import { createClient, type HubRestAPIClient } from '@farcaster/hub-nodejs'
import type { FrameData, User, ApiResponse } from '@/lib/types'

export class FarcasterService {
  private client: HubRestAPIClient

  constructor() {
    // Initialize with environment variables
    const hubUrl = process.env.NEXT_PUBLIC_FARCASTER_HUB_URL || 'https://hub-api.neynar.com'
    const apiKey = process.env.NEXT_PUBLIC_NEYNAR_API_KEY

    if (!apiKey) {
      console.warn('Farcaster API key not configured')
    }

    // For now, we'll use a basic setup - in production, you'd configure this properly
    this.client = createClient({
      hubUrl,
      apiKey
    })
  }

  async getUserByFid(fid: number): Promise<ApiResponse<any>> {
    try {
      const response = await fetch(`https://api.neynar.com/v2/farcaster/user/bulk?fids=${fid}`, {
        headers: {
          'accept': 'application/json',
          'api_key': process.env.NEXT_PUBLIC_NEYNAR_API_KEY || ''
        }
      })

      const data = await response.json()

      if (data.users && data.users.length > 0) {
        return {
          success: true,
          data: data.users[0]
        }
      }

      return {
        success: false,
        error: 'User not found'
      }
    } catch (error) {
      console.error('Farcaster user lookup error:', error)
      return {
        success: false,
        error: 'Failed to fetch user data'
      }
    }
  }

  async getUserByAddress(address: string): Promise<ApiResponse<any>> {
    try {
      const response = await fetch(`https://api.neynar.com/v2/farcaster/user/bulk-by-address?addresses=${address}`, {
        headers: {
          'accept': 'application/json',
          'api_key': process.env.NEXT_PUBLIC_NEYNAR_API_KEY || ''
        }
      })

      const data = await response.json()

      if (data[address] && data[address].length > 0) {
        return {
          success: true,
          data: data[address][0]
        }
      }

      return {
        success: false,
        error: 'User not found for address'
      }
    } catch (error) {
      console.error('Farcaster address lookup error:', error)
      return {
        success: false,
        error: 'Failed to fetch user data'
      }
    }
  }

  async getUserCasts(fid: number, limit = 10): Promise<ApiResponse<any[]>> {
    try {
      const response = await fetch(`https://api.neynar.com/v2/farcaster/cast?fid=${fid}&limit=${limit}`, {
        headers: {
          'accept': 'application/json',
          'api_key': process.env.NEXT_PUBLIC_NEYNAR_API_KEY || ''
        }
      })

      const data = await response.json()

      return {
        success: true,
        data: data.result?.casts || []
      }
    } catch (error) {
      console.error('Farcaster casts lookup error:', error)
      return {
        success: false,
        error: 'Failed to fetch user casts'
      }
    }
  }

  async publishCast(text: string, signerUuid: string): Promise<ApiResponse<any>> {
    try {
      const response = await fetch('https://api.neynar.com/v2/farcaster/cast', {
        method: 'POST',
        headers: {
          'accept': 'application/json',
          'content-type': 'application/json',
          'api_key': process.env.NEXT_PUBLIC_NEYNAR_API_KEY || ''
        },
        body: JSON.stringify({
          signer_uuid: signerUuid,
          text
        })
      })

      const data = await response.json()

      return {
        success: true,
        data
      }
    } catch (error) {
      console.error('Farcaster cast publish error:', error)
      return {
        success: false,
        error: 'Failed to publish cast'
      }
    }
  }

  // Frame validation and processing
  validateFrameMessage(frameData: any): boolean {
    try {
      // Basic validation - in production, you'd verify signatures
      return !!(frameData && frameData.fid && frameData.buttonIndex)
    } catch {
      return false
    }
  }

  parseFrameData(frameData: any): FrameData {
    return {
      fid: frameData.fid,
      url: frameData.url,
      messageHash: frameData.messageHash,
      timestamp: frameData.timestamp,
      network: frameData.network,
      buttonIndex: frameData.buttonIndex,
      inputText: frameData.inputText,
      state: frameData.state
    }
  }

  // Frame response helpers
  createFrameResponse(
    image: string,
    buttons?: Array<{ label: string; action?: string }>,
    input?: { text: string },
    state?: string
  ) {
    const response: any = {
      image,
      version: 'vNext'
    }

    if (buttons && buttons.length > 0) {
      response.buttons = buttons.map((btn, index) => ({
        label: btn.label,
        action: btn.action || 'post',
        ...(index === 0 && { target: `${process.env.NEXT_PUBLIC_APP_URL}/api/frame` })
      }))
    }

    if (input) {
      response.input = input
    }

    if (state) {
      response.state = state
    }

    return response
  }

  // User authentication helpers
  async authenticateUser(fid: number): Promise<User | null> {
    try {
      const userResponse = await this.getUserByFid(fid)

      if (!userResponse.success || !userResponse.data) {
        return null
      }

      const farcasterUser = userResponse.data

      // Create or update user in our system
      const user: User = {
        userId: farcasterUser.fid.toString(),
        farcasterId: farcasterUser.fid.toString(),
        watchlist: [], // Will be loaded from storage
        notificationPreferences: {
          email: false,
          push: true,
          digestFrequency: 'daily',
          breakingNews: true
        },
        tokenBalance: 0,
        createdAt: new Date(),
        updatedAt: new Date()
      }

      return user
    } catch (error) {
      console.error('User authentication error:', error)
      return null
    }
  }
}

// Export singleton instance
export const farcasterService = new FarcasterService()

