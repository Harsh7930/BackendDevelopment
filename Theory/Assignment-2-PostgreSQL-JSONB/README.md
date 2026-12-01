# Assignment 02: PostgreSQL JSONB

## Overview

This assignment demonstrates how PostgreSQL can combine relational columns with flexible JSONB documents. It covers JSONB data modelling, operators, updates, GIN indexes, query plans, and a comparison with MongoDB.

## Contents

- [Full assignment submission](590018621assignment2.md) — conceptual answers and all SQL tasks.
- Product-table design with fixed columns plus JSONB attributes.
- Insert, read, filter, update, and index examples.
- `EXPLAIN ANALYZE` guidance for evaluating query plans.
- Equivalent MongoDB document/query examples and a technology comparison.

## Requirements

- PostgreSQL 14 or later
- `psql` command-line client, pgAdmin, or another PostgreSQL SQL client

## Run the SQL examples

1. Create a database, for example `backend_assignment_2`.
2. Open the full assignment submission and run its SQL blocks in order.
3. Use `EXPLAIN ANALYZE` on the provided queries after inserting the sample records.

The assignment uses only local sample data. The exact execution plan and timings depend on PostgreSQL version, table size, and database statistics.

## Key takeaway

Use normal relational columns for stable, validated fields and JSONB for controlled, variable attributes. A GIN index can speed up matching JSONB structures, while expression indexes may be better for frequently queried extracted values.
