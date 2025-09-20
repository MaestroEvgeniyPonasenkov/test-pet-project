#!/usr/bin/env python3

import subprocess
import sys
from pathlib import Path


def run_command(command):
    """Run a command and return the result"""
    try:
        result = subprocess.run(command, shell=True,
                                check=True, capture_output=True, text=True)
        print(f"✅ {command}")
        if result.stdout:
            print(result.stdout)
        return True
    except subprocess.CalledProcessError as e:
        print(f"❌ {command}")
        print(f"Error: {e.stderr}")
        return False


def main():
    print("🌱 Seeding database with sample users...")

    if not run_command("python scripts/seed_users.py"):
        print("❌ Seeding failed")
        sys.exit(1)

    print("✅ Database seeded successfully!")


if __name__ == "__main__":
    main()
