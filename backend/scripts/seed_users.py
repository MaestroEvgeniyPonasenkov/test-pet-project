#!/usr/bin/env python3

from app.db.base import Base
from app.models.user import User
from app.db.session import SessionLocal, engine
from sqlalchemy.orm import Session
import sys
from pathlib import Path

sys.path.append(str(Path(__file__).parent.parent))


def create_tables():
    Base.metadata.create_all(bind=engine)


def seed_users():
    db = SessionLocal()

    try:
        users_data = [
            {"name": "John Doe", "email": "john.doe@example.com"},
            {"name": "Jane Smith", "email": "jane.smith@example.com"},
            {"name": "Bob Johnson", "email": "bob.johnson@example.com"}
        ]

        for user_data in users_data:
            existing_user = db.query(User).filter(
                User.email == user_data["email"]).first()
            if not existing_user:
                user = User(**user_data)
                db.add(user)
                print(
                    f"Added user: {user_data['name']} ({user_data['email']})")
            else:
                print(f"User already exists: {user_data['email']}")

        db.commit()
        print("Database seeded successfully!")

    except Exception as e:
        db.rollback()
        print(f"Error seeding database: {e}")
        sys.exit(1)
    finally:
        db.close()


if __name__ == "__main__":
    print("Creating tables...")
    create_tables()

    print("Seeding users...")
    seed_users()
