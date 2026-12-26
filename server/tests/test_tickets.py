
import pytest
from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from sqlalchemy.pool import StaticPool

from app.db.base import Base
from app.db.session import get_db
from app.main import app as fastapi_app
import app.models  # Ensure all models are registered


@pytest.fixture
def client():
    # Create a temporary in-memory SQLite database for testing.
    test_engine = create_engine(
        "sqlite://",
        connect_args={"check_same_thread": False},
        poolclass=StaticPool,
    )

    Base.metadata.create_all(bind=test_engine)

    TestingSessionLocal = sessionmaker(
        bind=test_engine,
        autoflush=False,
        autocommit=False,
    )

    def override_get_db():
        db = TestingSessionLocal()
        try:
            yield db
        finally:
            db.close()

    # Replace the real Neon database dependency during tests.
    fastapi_app.dependency_overrides[get_db] = override_get_db

    with TestClient(fastapi_app) as test_client:
        yield test_client

    fastapi_app.dependency_overrides.clear()
    Base.metadata.drop_all(bind=test_engine)
    test_engine.dispose()


def create_sample_ticket(client):
    return client.post(
        "/api/v1/tickets/",
        json={
            "subject": "Unable to access my account",
            "description": "Cannot log in after resetting my password.",
            "customer_name": "Rahul Sharma",
            "customer_email": "rahul@example.com",
            "priority": "high",
        },
    )


def test_create_ticket(client):
    response = create_sample_ticket(client)

    assert response.status_code == 201

    data = response.json()
    assert data["subject"] == "Unable to access my account"
    assert data["customer_email"] == "rahul@example.com"
    assert data["status"] == "open"
    assert data["priority"] == "high"
    assert "id" in data


def test_list_tickets(client):
    create_sample_ticket(client)

    response = client.get("/api/v1/tickets/")

    assert response.status_code == 200
    assert len(response.json()) == 1
    assert response.json()[0]["customer_name"] == "Rahul Sharma"


def test_get_single_ticket(client):
    create_response = create_sample_ticket(client)
    ticket_id = create_response.json()["id"]

    response = client.get(f"/api/v1/tickets/{ticket_id}")

    assert response.status_code == 200
    assert response.json()["id"] == ticket_id


def test_update_ticket(client):
    create_response = create_sample_ticket(client)
    ticket_id = create_response.json()["id"]

    response = client.patch(
        f"/api/v1/tickets/{ticket_id}",
        json={
            "status": "in_progress",
            "priority": "urgent",
        },
    )

    assert response.status_code == 200
    assert response.json()["status"] == "in_progress"
    assert response.json()["priority"] == "urgent"


def test_delete_ticket(client):
    create_response = create_sample_ticket(client)
    ticket_id = create_response.json()["id"]

    response = client.delete(f"/api/v1/tickets/{ticket_id}")

    assert response.status_code == 204

    get_response = client.get(f"/api/v1/tickets/{ticket_id}")
    assert get_response.status_code == 404


def test_get_missing_ticket(client):
    response = client.get(
        "/api/v1/tickets/00000000-0000-0000-0000-000000000001"
    )

    assert response.status_code == 404


def test_invalid_ticket_priority(client):
    response = client.post(
        "/api/v1/tickets/",
        json={
            "subject": "Test ticket",
            "description": "Testing invalid priority.",
            "customer_name": "Rahul Sharma",
            "customer_email": "rahul@example.com",
            "priority": "super_urgent",
        },
    )

    assert response.status_code == 422
