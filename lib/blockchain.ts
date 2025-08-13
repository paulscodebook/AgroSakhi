// Blockchain integration for agricultural data verification
export interface BlockchainRecord {
  id: string
  farmerId: string
  timestamp: number
  dataType: "crop" | "weather" | "consultation" | "disease_detection"
  data: any
  hash: string
  previousHash: string
  verified: boolean
}

export class AgroBlockchain {
  private records: BlockchainRecord[] = []

  // Simulate blockchain hash generation
  private generateHash(data: string): string {
    let hash = 0
    for (let i = 0; i < data.length; i++) {
      const char = data.charCodeAt(i)
      hash = (hash << 5) - hash + char
      hash = hash & hash // Convert to 32-bit integer
    }
    return Math.abs(hash).toString(16)
  }

  // Add new record to blockchain
  async addRecord(farmerId: string, dataType: BlockchainRecord["dataType"], data: any): Promise<string> {
    const timestamp = Date.now()
    const previousHash = this.records.length > 0 ? this.records[this.records.length - 1].hash : "0"
    const recordData = JSON.stringify({ farmerId, dataType, data, timestamp, previousHash })
    const hash = this.generateHash(recordData)

    const record: BlockchainRecord = {
      id: `block_${timestamp}`,
      farmerId,
      timestamp,
      dataType,
      data,
      hash,
      previousHash,
      verified: true,
    }

    this.records.push(record)

    // Simulate blockchain network verification delay
    await new Promise((resolve) => setTimeout(resolve, 1000))

    return record.id
  }

  // Verify record integrity
  verifyRecord(recordId: string): boolean {
    const record = this.records.find((r) => r.id === recordId)
    if (!record) return false

    const recordData = JSON.stringify({
      farmerId: record.farmerId,
      dataType: record.dataType,
      data: record.data,
      timestamp: record.timestamp,
      previousHash: record.previousHash,
    })

    const expectedHash = this.generateHash(recordData)
    return expectedHash === record.hash
  }

  // Get farmer's records
  getFarmerRecords(farmerId: string): BlockchainRecord[] {
    return this.records.filter((r) => r.farmerId === farmerId)
  }

  // Get verification status
  getVerificationStatus(farmerId: string): {
    totalRecords: number
    verifiedRecords: number
    trustScore: number
  } {
    const farmerRecords = this.getFarmerRecords(farmerId)
    const verifiedCount = farmerRecords.filter((r) => this.verifyRecord(r.id)).length
    const trustScore = farmerRecords.length > 0 ? (verifiedCount / farmerRecords.length) * 100 : 0

    return {
      totalRecords: farmerRecords.length,
      verifiedRecords: verifiedCount,
      trustScore: Math.round(trustScore),
    }
  }
}

// Global blockchain instance
export const agroBlockchain = new AgroBlockchain()

// Smart contract simulation for agricultural transactions
export class AgroSmartContract {
  private contracts: Map<string, any> = new Map()

  // Create crop insurance contract
  async createInsuranceContract(farmerId: string, cropType: string, coverage: number): Promise<string> {
    const contractId = `insurance_${Date.now()}`
    const contract = {
      id: contractId,
      farmerId,
      cropType,
      coverage,
      premium: coverage * 0.05, // 5% of coverage
      status: "active",
      createdAt: Date.now(),
    }

    this.contracts.set(contractId, contract)

    // Record on blockchain
    await agroBlockchain.addRecord(farmerId, "consultation", {
      type: "insurance_contract",
      contractId,
      details: contract,
    })

    return contractId
  }

  // Process insurance claim
  async processClaim(contractId: string, damagePercentage: number): Promise<boolean> {
    const contract = this.contracts.get(contractId)
    if (!contract || contract.status !== "active") return false

    if (damagePercentage > 30) {
      // Claim threshold
      const payout = (contract.coverage * damagePercentage) / 100
      contract.status = "claimed"
      contract.payout = payout

      // Record claim on blockchain
      await agroBlockchain.addRecord(contract.farmerId, "consultation", {
        type: "insurance_claim",
        contractId,
        damagePercentage,
        payout,
      })

      return true
    }

    return false
  }
}

export const agroSmartContract = new AgroSmartContract()
