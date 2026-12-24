# Compatibility wrapper for the previous static build command.
import subprocess
subprocess.run(['npm', 'run', 'build'], check=True)
