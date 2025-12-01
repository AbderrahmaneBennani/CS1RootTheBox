# We use a lightweight Python image instead of full Ubuntu
FROM python:3.9-slim

# 1. Install the Python FTP Library (for the 4th FTP server)
RUN pip install pyftpdlib

# 2. Copy the HTTP Mock Script
COPY scripts/http_mock.py /opt/http_mock.py

# 3. Create a startup script
# This script launches 5 HTTP listeners (Task 1) and 1 Python FTP listener (Task 2)
# All other FTP servers are running in sidecar containers!
RUN echo "#!/bin/bash" > /opt/start.sh && \
    echo "echo 'Starting Main Container Services...'" >> /opt/start.sh && \
    echo "python3 /opt/http_mock.py 80 'Apache/2.4.41 (Ubuntu)' &" >> /opt/start.sh && \
    echo "python3 /opt/http_mock.py 8000 'nginx/1.18.0' &" >> /opt/start.sh && \
    echo "python3 /opt/http_mock.py 8080 'Microsoft-IIS/10.0' &" >> /opt/start.sh && \
    echo "python3 /opt/http_mock.py 8081 'lighttpd/1.4.55' &" >> /opt/start.sh && \
    echo "python3 /opt/http_mock.py 9000 'Python/3.8 SimpleHTTP' &" >> /opt/start.sh && \
    echo "python3 -m pyftpdlib -p 21000 &" >> /opt/start.sh && \
    echo "wait" >> /opt/start.sh && \
    chmod +x /opt/start.sh

# 4. Run the startup script
CMD ["/opt/start.sh"]