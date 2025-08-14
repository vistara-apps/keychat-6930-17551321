
export interface Creator {
  creatorId: string;
  farcasterId: string;
  walletAddress: string;
  name: string;
  bio: string;
  profilePictureUrl: string;
  createdChatRooms: ChatRoom[];
}

export interface ChatRoom {
  roomId: string;
  creatorId: string;
  name: string;
  description: string;
  accessKeyContractAddress: string;
  accessKeyTokenId: string;
  bondingCurveAddress: string;
  createdAt: string;
  creator?: Creator;
  currentPrice: number;
  totalKeys: number;
  keyHolders: number;
}

export interface AccessKey {
  tokenId: string;
  roomId: string;
  ownerWalletAddress: string;
  mintedAt: string;
  latestPrice: number;
  chatRoom?: ChatRoom;
}

export interface MarketplaceListing {
  listingId: string;
  tokenId: string;
  sellerWalletAddress: string;
  price: number;
  status: 'active' | 'sold' | 'cancelled';
  listedAt: string;
  expiresAt: string;
  accessKey?: AccessKey;
}

export interface BondingCurveData {
  currentSupply: number;
  currentPrice: number;
  priceHistory: Array<{ supply: number; price: number }>;
}
