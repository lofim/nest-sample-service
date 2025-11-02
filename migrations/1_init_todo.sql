CREATE TABLE todos (
    id UUID PRIMARY KEY,
    description VARCHAR(255) NOT NULL,
    state VARCHAR(10) NOT NULL CHECK (state IN ('open', 'closed')),
    created_at TIMESTAMP NOT NULL,
    created_by UUID NOT NULL,
    updated_at TIMESTAMP NULL,
    updated_by UUID NULL
);
