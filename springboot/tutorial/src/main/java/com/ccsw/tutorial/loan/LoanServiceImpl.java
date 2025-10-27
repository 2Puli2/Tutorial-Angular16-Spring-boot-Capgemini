package com.ccsw.tutorial.loan;

import com.ccsw.tutorial.client.ClientService;
import com.ccsw.tutorial.game.GameService;
import com.ccsw.tutorial.loan.model.Loan;
import com.ccsw.tutorial.loan.model.LoanDto;
import com.ccsw.tutorial.loan.model.LoanSearchDto;
import jakarta.transaction.Transactional;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.time.LocalDate;
import java.util.Date;
import java.util.List;

@Service
@Transactional
public class LoanServiceImpl implements LoanService {

    @Autowired
    LoanRepository loanRepository;
    @Autowired
    ClientService clientService;
    @Autowired
    GameService gameService;

    @Override
    public Page<Loan> findPage(Long idTitle, Long idClient, LocalDate date, LoanSearchDto dto) {
        Pageable pageable = dto.getPageable().getPageable();

        Specification<Loan> spec = (root, query, builder) -> builder.conjunction();

        if (dto.getClientName() != null && !dto.getClientName().isEmpty()) {
            spec = spec.and((root, query, builder) -> builder.equal(root.join("client").get("name"), dto.getClientName()));
        }

        if (dto.getGameTitle() != null && !dto.getGameTitle().isEmpty()) {
            spec = spec.and((root, query, builder) -> builder.equal(root.join("game").get("title"), dto.getGameTitle()));
        }

        if (dto.getFilterDate() != null) {
            Date day = dto.getFilterDate();

            spec = spec.and((root, query, builder) -> builder.lessThanOrEqualTo(root.get("dateIn"), day));
            spec = spec.and((root, query, builder) -> builder.greaterThanOrEqualTo(root.get("dateEnd"), day));
        }

        return loanRepository.findAll(spec, dto.getPageable().getPageable());
    }

    @Override
    public void save(Long id, LoanDto dto) {
        Loan loan;
        Date start = dto.getDateIn();
        Date end = dto.getDateEnd();

        if (id == null) {
            loan = new Loan();
        } else {
            loan = this.loanRepository.findById(id).orElseThrow(() -> new IllegalArgumentException("Loan no encontrado"));
        }
        // No se puede prestar el mismo juego a dos usuarios durante el mismo periodo de tiempo
        List<Loan> conflictingGameLoans = loanRepository.findAll(
                (root, query, builder) -> builder.and(builder.equal(root.get("game").get("id"), dto.getGame().getId()), builder.lessThanOrEqualTo(root.get("dateEnd"), end), builder.greaterThanOrEqualTo(root.get("dateIn"), start)));
        if (conflictingGameLoans.stream().anyMatch(l -> !l.getId().equals(id))) {
            throw new ResponseStatusException(HttpStatus.INTERNAL_SERVER_ERROR, "El juego no puede estar prestado a dos clientes en un mismo día");
        }

        // Un cliente no puede recibir dos juegos durante el mismo periodo de tiempo
        List<Loan> conflictingClientLoans = loanRepository.findAll(
                (root, query, builder) -> builder.and(builder.equal(root.get("client").get("id"), dto.getClient().getId()), builder.lessThanOrEqualTo(root.get("dateEnd"), end), builder.greaterThanOrEqualTo(root.get("dateIn"), start)));
        if (conflictingClientLoans.stream().filter(l -> !l.getId().equals(id)).count() >= 2) {
            throw new ResponseStatusException(HttpStatus.INTERNAL_SERVER_ERROR, "El cliente tiene dos préstamos en una misma fecha");
        }
        assert loan != null;
        BeanUtils.copyProperties(dto, loan, "id", "game", "client");

        loan.setGame(gameService.get(dto.getGame().getId()));
        loan.setClient(clientService.get(dto.getClient().getId()));
        loan.setDateIn(start);
        loan.setDateEnd(end);

        this.loanRepository.save(loan);
    }

    @Override
    public void delete(Long id) throws Exception {

        if (this.loanRepository.findById(id).orElse(null) == null) {
            throw new Exception("Not exists");
        }
        this.loanRepository.deleteById(id);
    }

    @Override
    public Loan get(Long id) {
        return loanRepository.findById(id).orElse(null);
    }
}
