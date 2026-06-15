USE rbac_db;

-- SAMPLE USERS

INSERT INTO users (full_name, email, password, role)
VALUES 
('Admin User', 'admin@test.com', '$2b$10$dummyhash', 'Admin'),
('Instructor One', 'instructor@test.com', '$2b$10$dummyhash', 'Instructor'),
('Instructor Two', 'instructor2@test.com', '$2b$10$dummyhash', 'Instructor'),
('Student One', 'student@test.com', '$2b$10$dummyhash', 'Student');