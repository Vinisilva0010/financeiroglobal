/**
 * Serviços para integração com blockchain
 * Exemplo genérico - adapte conforme sua necessidade (Ethereum, Solana, etc.)
 */

export interface WalletConnection {
  address: string
  chainId: number
  isConnected: boolean
}

export interface Transaction {
  hash: string
  from: string
  to: string
  value: string
  timestamp: number
  status: 'pending' | 'confirmed' | 'failed'
}

class BlockchainService {
  private provider: any = null
  private signer: any = null

  /**
   * Conecta à carteira do usuário
   */
  async connectWallet(): Promise<WalletConnection> {
    try {
      // Exemplo usando window.ethereum (MetaMask, etc.)
      if (typeof window !== 'undefined' && (window as any).ethereum) {
        const accounts = await (window as any).ethereum.request({
          method: 'eth_requestAccounts',
        })

        const chainId = await (window as any).ethereum.request({
          method: 'eth_chainId',
        })

        return {
          address: accounts[0],
          chainId: parseInt(chainId, 16),
          isConnected: true,
        }
      }

      throw new Error('Nenhum provedor de carteira encontrado')
    } catch (error) {
      console.error('Erro ao conectar carteira:', error)
      throw error
    }
  }

  /**
   * Desconecta a carteira
   */
  async disconnectWallet(): Promise<void> {
    this.provider = null
    this.signer = null
  }

  /**
   * Obtém o saldo de um endereço
   */
  async getBalance(address: string): Promise<string> {
    try {
      if (typeof window !== 'undefined' && (window as any).ethereum) {
        const balance = await (window as any).ethereum.request({
          method: 'eth_getBalance',
          params: [address, 'latest'],
        })

        // Converte de Wei para Ether (exemplo para Ethereum)
        return (parseInt(balance, 16) / 1e18).toFixed(4)
      }

      throw new Error('Provedor não disponível')
    } catch (error) {
      console.error('Erro ao obter saldo:', error)
      throw error
    }
  }

  /**
   * Envia uma transação
   */
  async sendTransaction(
    to: string,
    value: string,
    data?: string
  ): Promise<Transaction> {
    try {
      if (typeof window !== 'undefined' && (window as any).ethereum) {
        const accounts = await (window as any).ethereum.request({
          method: 'eth_accounts',
        })

        const transactionParameters = {
          to,
          from: accounts[0],
          value: (parseFloat(value) * 1e18).toString(16), // Converte para Wei
          data: data || '0x',
        }

        const txHash = await (window as any).ethereum.request({
          method: 'eth_sendTransaction',
          params: [transactionParameters],
        })

        return {
          hash: txHash,
          from: accounts[0],
          to,
          value,
          timestamp: Date.now(),
          status: 'pending',
        }
      }

      throw new Error('Provedor não disponível')
    } catch (error) {
      console.error('Erro ao enviar transação:', error)
      throw error
    }
  }

  /**
   * Verifica o status de uma transação
   */
  async getTransactionStatus(txHash: string): Promise<'pending' | 'confirmed' | 'failed'> {
    try {
      if (typeof window !== 'undefined' && (window as any).ethereum) {
        const receipt = await (window as any).ethereum.request({
          method: 'eth_getTransactionReceipt',
          params: [txHash],
        })

        if (!receipt) return 'pending'
        return receipt.status === '0x1' ? 'confirmed' : 'failed'
      }

      throw new Error('Provedor não disponível')
    } catch (error) {
      console.error('Erro ao verificar status da transação:', error)
      throw error
    }
  }

  /**
   * Assina uma mensagem
   */
  async signMessage(message: string): Promise<string> {
    try {
      if (typeof window !== 'undefined' && (window as any).ethereum) {
        const accounts = await (window as any).ethereum.request({
          method: 'eth_accounts',
        })

        const signature = await (window as any).ethereum.request({
          method: 'personal_sign',
          params: [message, accounts[0]],
        })

        return signature
      }

      throw new Error('Provedor não disponível')
    } catch (error) {
      console.error('Erro ao assinar mensagem:', error)
      throw error
    }
  }
}

export const blockchain = new BlockchainService()



