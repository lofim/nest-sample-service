-- Setup keycloak IDP
CREATE USER keycloak;
ALTER ROLE keycloak WITH PASSWORD 'password';

CREATE DATABASE keycloak;
GRANT ALL PRIVILEGES ON DATABASE keycloak TO keycloak;
\connect keycloak
GRANT ALL PRIVILEGES ON SCHEMA public TO keycloak;

-- Setup application 
CREATE USER app;
ALTER ROLE app WITH PASSWORD 'password';

CREATE DATABASE app;
GRANT ALL PRIVILEGES ON DATABASE app TO app;
\connect app
GRANT ALL PRIVILEGES ON SCHEMA public TO app;
