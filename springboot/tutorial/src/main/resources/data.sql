INSERT INTO category(name) VALUES ('Eurogames');
INSERT INTO category(name) VALUES ('Ameritrash');
INSERT INTO category(name) VALUES ('Familiar');

INSERT INTO author(name, nationality) VALUES ('Alan R. Moon', 'US');
INSERT INTO author(name, nationality) VALUES ('Vital Lacerda', 'PT');
INSERT INTO author(name, nationality) VALUES ('Simone Luciani', 'IT');
INSERT INTO author(name, nationality) VALUES ('Perepau Llistosella', 'ES');
INSERT INTO author(name, nationality) VALUES ('Michael Kiesling', 'DE');
INSERT INTO author(name, nationality) VALUES ('Phil Walker-Harding', 'US');

INSERT INTO game(title, age, category_id, author_id) VALUES ('On Mars', '14', 1, 2);
INSERT INTO game(title, age, category_id, author_id) VALUES ('Aventureros al tren', '8', 3, 1);
INSERT INTO game(title, age, category_id, author_id) VALUES ('1920: Wall Street', '12', 1, 4);
INSERT INTO game(title, age, category_id, author_id) VALUES ('Barrage', '14', 1, 3);
INSERT INTO game(title, age, category_id, author_id) VALUES ('Los viajes de Marco Polo', '12', 1, 3);
INSERT INTO game(title, age, category_id, author_id) VALUES ('Azul', '8', 3, 5);

INSERT INTO client(name) VALUES ('Julio Berne');
INSERT INTO client(name) VALUES ('Post Malone');
INSERT INTO client(name) VALUES ('Eduardo Cortés');
INSERT INTO client(name) VALUES ('Carles Puyol');
INSERT INTO client(name) VALUES ('Jimmy Neutron');
INSERT INTO client(name) VALUES ('Lorenzo Lamas');
INSERT INTO client(name) VALUES ('Fernando Torres');

INSERT INTO loan(title, name_Client, date_In, date_End) VALUES (1,2, '2025-10-25', '2025-10-29');
INSERT INTO loan(title, name_Client, date_In, date_End) VALUES (4,6, '2025-10-26', '2025-10-30');
INSERT INTO loan(title, name_Client, date_In, date_End) VALUES (6,3, '2025-10-27', '2025-10-31');
INSERT INTO loan(title, name_Client, date_In, date_End) VALUES (2,1, '2025-10-28', '2025-11-01');
INSERT INTO loan(title, name_Client, date_In, date_End) VALUES (3,4, '2025-10-29', '2025-11-02');
INSERT INTO loan(title, name_Client, date_In, date_End) VALUES (1,5, '2025-10-30', '2025-11-03');
INSERT INTO loan(title, name_Client, date_In, date_End) VALUES (5,2, '2025-10-31', '2025-11-04');
INSERT INTO loan(title, name_Client, date_In, date_End) VALUES (2,1, '2025-11-02', '2025-11-05');
INSERT INTO loan(title, name_Client, date_In, date_End) VALUES (6,4, '2025-11-02', '2025-11-06');
INSERT INTO loan(title, name_Client, date_In, date_End) VALUES (5,5, '2025-11-05', '2025-11-07');

