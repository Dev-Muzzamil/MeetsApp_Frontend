const os = require('os');
const fs = require('fs');
const path = require('path');

function getLocalIP() {
  const interfaces = os.networkInterfaces();

  // Priority order: WiFi > Ethernet > Other (excluding virtual adapters)
  const priorityOrder = ['WiFi', 'Wireless', 'Ethernet', 'Local Area Connection'];

  let bestIP = null;
  let bestPriority = -1;

  for (const name of Object.keys(interfaces)) {
    // Skip virtual adapters (WSL, Hyper-V, Docker, etc.)
    if (name.toLowerCase().includes('vEthernet') ||
        name.toLowerCase().includes('hyper-v') ||
        name.toLowerCase().includes('docker') ||
        name.toLowerCase().includes('virtual') ||
        name.toLowerCase().includes('wsl')) {
      continue;
    }

    for (const iface of interfaces[name]) {
      if (iface.family === 'IPv4' && !iface.internal && !iface.address.startsWith('169.')) {
        // Check priority based on interface name
        let priority = -1;
        for (let i = 0; i < priorityOrder.length; i++) {
          if (name.toLowerCase().includes(priorityOrder[i].toLowerCase())) {
            priority = i;
            break;
          }
        }

        // If this is a higher priority interface or we don't have one yet
        if (priority > bestPriority || bestIP === null) {
          bestIP = iface.address;
          bestPriority = priority;
        }

        console.log(`Found IP: ${iface.address} on interface: ${name} (priority: ${priority})`);
      }
    }
  }

  return bestIP;
}

const ip = getLocalIP();
if (ip) {
  const envPath = path.join(__dirname, '.env');
  const baseUrlLine = `BASE_URL=http://${ip}:5000`;
  fs.writeFileSync(envPath, baseUrlLine + '\n');
  console.log(`✅ Updated .env file with IP: ${ip}`);
  console.log(`✅ BASE_URL set to: ${baseUrlLine}`);
  console.log(`📱 Your Expo Go app should now connect to: http://${ip}:5000`);
} else {
  console.log('❌ Could not detect local IP address. BASE_URL not updated.');
  console.log('💡 Make sure you are connected to WiFi and try again.');
}
