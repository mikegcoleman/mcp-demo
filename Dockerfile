# Using an older, vulnerable Node.js version
FROM node:14.15.0

# Running as root user (security risk)
# No USER directive to switch to non-root

# Setting working directory
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies with npm (not using npm ci for production)
RUN npm install

# Copy all application files including secrets
COPY . .

# Copy sensitive file (security risk)
COPY aws_secret_key ./aws_secret_key

# Expose port
EXPOSE 3000

# Add some sensitive environment variables (security risk)
ENV AWS_ACCESS_KEY_ID=AKIAIOSFODNN7EXAMPLE
ENV AWS_SECRET_ACCESS_KEY=wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY
ENV DB_PASSWORD=super_secret_password123

# Run application as root (security risk)
CMD ["npm", "start"]