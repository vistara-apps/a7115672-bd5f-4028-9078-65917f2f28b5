import { FarcasterUser } from '../types';

export class FarcasterAPI {
  private static readonly HUB_API_URL = 'https://api.farcaster.xyz/v1';

  static async getUserByFid(fid: number): Promise<FarcasterUser | null> {
    try {
      const response = await fetch(`${this.HUB_API_URL}/user?fid=${fid}`);

      if (!response.ok) {
        throw new Error(`Farcaster API error: ${response.status}`);
      }

      const data = await response.json();

      if (data.user) {
        return {
          fid: data.user.fid,
          username: data.user.username,
          displayName: data.user.displayName || data.user.username,
          pfp: data.user.pfp?.url,
          bio: data.user.profile?.bio?.text
        };
      }

      return null;
    } catch (error) {
      console.error('Error fetching Farcaster user:', error);
      return this.getMockUser(fid);
    }
  }

  static async getUserByUsername(username: string): Promise<FarcasterUser | null> {
    try {
      const response = await fetch(`${this.HUB_API_URL}/userByUsername?username=${username}`);

      if (!response.ok) {
        throw new Error(`Farcaster API error: ${response.status}`);
      }

      const data = await response.json();

      if (data.user) {
        return {
          fid: data.user.fid,
          username: data.user.username,
          displayName: data.user.displayName || data.user.username,
          pfp: data.user.pfp?.url,
          bio: data.user.profile?.bio?.text
        };
      }

      return null;
    } catch (error) {
      console.error('Error fetching Farcaster user by username:', error);
      return null;
    }
  }

  static async getUserCasts(fid: number, limit: number = 10): Promise<any[]> {
    try {
      const response = await fetch(`${this.HUB_API_URL}/casts?fid=${fid}&limit=${limit}`);

      if (!response.ok) {
        throw new Error(`Farcaster API error: ${response.status}`);
      }

      const data = await response.json();
      return data.casts || [];
    } catch (error) {
      console.error('Error fetching user casts:', error);
      return [];
    }
  }

  // Mock data for development
  private static getMockUser(fid: number): FarcasterUser {
    const mockUsers: { [key: number]: FarcasterUser } = {
      1: {
        fid: 1,
        username: 'vitalik',
        displayName: 'Vitalik Buterin',
        pfp: 'https://example.com/vitalik.jpg',
        bio: 'Ethereum co-founder'
      },
      2: {
        fid: 2,
        username: 'cz_binance',
        displayName: 'CZ',
        pfp: 'https://example.com/cz.jpg',
        bio: 'Founder of Binance'
      },
      3: {
        fid: 3,
        username: 'solanatracker',
        displayName: 'Solana Tracker',
        pfp: 'https://example.com/solana.jpg',
        bio: 'Tracking Solana ecosystem developments'
      }
    };

    return mockUsers[fid] || {
      fid,
      username: `user${fid}`,
      displayName: `User ${fid}`,
      bio: 'Crypto enthusiast'
    };
  }

  // Frame-related utilities
  static generateFrameUrl(action: string, data: any): string {
    const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';
    const params = new URLSearchParams({
      action,
      data: JSON.stringify(data)
    });

    return `${baseUrl}/frame?${params.toString()}`;
  }

  static parseFrameAction(searchParams: URLSearchParams): { action: string; data: any } | null {
    try {
      const action = searchParams.get('action');
      const dataStr = searchParams.get('data');

      if (!action || !dataStr) return null;

      const data = JSON.parse(dataStr);
      return { action, data };
    } catch (error) {
      console.error('Error parsing frame action:', error);
      return null;
    }
  }
}

