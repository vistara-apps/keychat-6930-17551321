
import { Creator, ChatRoom, AccessKey, MarketplaceListing, BondingCurveData } from '../types';

export const mockCreators: Creator[] = [
  {
    creatorId: '1',
    farcasterId: 'vitalik',
    walletAddress: '0x1234...5678',
    name: 'Vitalik Buterin',
    bio: 'Ethereum founder sharing insights on crypto and tech',
    profilePictureUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
    createdChatRooms: []
  },
  {
    creatorId: '2', 
    farcasterId: 'balajis',
    walletAddress: '0x2345...6789',
    name: 'Balaji Srinivasan',
    bio: 'Tech entrepreneur and crypto thought leader',
    profilePictureUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    createdChatRooms: []
  },
  {
    creatorId: '3',
    farcasterId: 'naval',
    walletAddress: '0x3456...7890', 
    name: 'Naval Ravikant',
    bio: 'Angel investor and startup advisor',
    profilePictureUrl: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&h=150&fit=crop&crop=face',
    createdChatRooms: []
  }
];

export const mockChatRooms: ChatRoom[] = [
  {
    roomId: '1',
    creatorId: '1',
    name: 'Ethereum Alpha',
    description: 'Exclusive insights on Ethereum development and roadmap',
    accessKeyContractAddress: '0xabc123...',
    accessKeyTokenId: '1',
    bondingCurveAddress: '0xdef456...',
    createdAt: '2024-01-15T10:00:00Z',
    currentPrice: 0.05,
    totalKeys: 42,
    keyHolders: 38
  },
  {
    roomId: '2',
    creatorId: '2', 
    name: 'Network State Alpha',
    description: 'Building the future of digital nations',
    accessKeyContractAddress: '0xghi789...',
    accessKeyTokenId: '2',
    bondingCurveAddress: '0xjkl012...',
    createdAt: '2024-01-20T14:30:00Z',
    currentPrice: 0.08,
    totalKeys: 28,
    keyHolders: 25
  },
  {
    roomId: '3',
    creatorId: '3',
    name: 'Startup Wisdom',
    description: 'Lessons from angel investing and entrepreneurship',
    accessKeyContractAddress: '0xmno345...',
    accessKeyTokenId: '3', 
    bondingCurveAddress: '0xpqr678...',
    createdAt: '2024-01-25T09:15:00Z',
    currentPrice: 0.12,
    totalKeys: 15,
    keyHolders: 14
  }
];

export const mockAccessKeys: AccessKey[] = [
  {
    tokenId: '1001',
    roomId: '1',
    ownerWalletAddress: '0x1111...2222',
    mintedAt: '2024-01-16T12:00:00Z',
    latestPrice: 0.05
  },
  {
    tokenId: '1002', 
    roomId: '2',
    ownerWalletAddress: '0x1111...2222',
    mintedAt: '2024-01-21T16:45:00Z', 
    latestPrice: 0.08
  }
];

export const mockMarketplaceListings: MarketplaceListing[] = [
  {
    listingId: '1',
    tokenId: '1003',
    sellerWalletAddress: '0x3333...4444',
    price: 0.07,
    status: 'active',
    listedAt: '2024-01-28T10:30:00Z',
    expiresAt: '2024-02-04T10:30:00Z'
  },
  {
    listingId: '2',
    tokenId: '1004', 
    sellerWalletAddress: '0x5555...6666',
    price: 0.15,
    status: 'active',
    listedAt: '2024-01-27T14:20:00Z',
    expiresAt: '2024-02-03T14:20:00Z'
  }
];

export const mockBondingCurveData: Record<string, BondingCurveData> = {
  '1': {
    currentSupply: 42,
    currentPrice: 0.05,
    priceHistory: [
      { supply: 0, price: 0.01 },
      { supply: 10, price: 0.02 },
      { supply: 20, price: 0.03 },
      { supply: 30, price: 0.04 },
      { supply: 42, price: 0.05 }
    ]
  },
  '2': {
    currentSupply: 28,
    currentPrice: 0.08,
    priceHistory: [
      { supply: 0, price: 0.01 },
      { supply: 10, price: 0.04 },
      { supply: 20, price: 0.06 },
      { supply: 28, price: 0.08 }
    ]
  },
  '3': {
    currentSupply: 15,
    currentPrice: 0.12,
    priceHistory: [
      { supply: 0, price: 0.02 },
      { supply: 5, price: 0.06 },
      { supply: 10, price: 0.09 },
      { supply: 15, price: 0.12 }
    ]
  }
};
