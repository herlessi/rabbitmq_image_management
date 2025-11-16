# Use official Node.js 22 image as base
FROM node:22

# Set working directory
WORKDIR /app

# Copy package.json and package-lock.json
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy application source
COPY . .

# Expose port (default for Express apps)
EXPOSE 3000

# Start the application
# CMD ["npm", "start"]
CMD ["node", "producers_and_consumers/producer_send_image.js"]