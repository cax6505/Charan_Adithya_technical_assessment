import sys
import os

# Ensure the root directory is in the python path so it can import the backend package
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from backend.main import app
