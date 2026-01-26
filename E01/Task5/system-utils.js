import os from 'os'

export async function getSystemInfo() {
  return {
    nodeVersion: process.version,
    platform: os.platform(),
    architecture: os.arch(),
    uptimeSeconds: os.uptime(),
    totalMemoryMB: Math.round(os.totalmem() / 1024 / 1024),
    cpuCores: os.cpus().length,
    processId: process.pid
  }
}