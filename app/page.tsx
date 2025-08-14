"use client";

import {
  useMiniKit,
  useAddFrame,
  useOpenUrl,
} from "@coinbase/onchainkit/minikit";
import {
  Name,
  Identity,
  Address,
  Avatar,
  EthBalance,
} from "@coinbase/onchainkit/identity";
import {
  ConnectWallet,
  Wallet,
  WalletDropdown,
  WalletDropdownDisconnect,
} from "@coinbase/onchainkit/wallet";
import { useEffect, useMemo, useState, useCallback } from "react";
import { CreatorCard } from "./components/CreatorCard";
import { AccessKeyCard } from "./components/AccessKeyCard";
import { MarketplaceFilter } from "./components/MarketplaceFilter";
import { CreateChatRoomForm } from "./components/CreateChatRoomForm";

export default function App() {
  const { setFrameReady, isFrameReady, context } = useMiniKit();
  const [frameAdded, setFrameAdded] = useState(false);
  const [activeTab, setActiveTab] = useState("marketplace");
  const [showCreateForm, setShowCreateForm] = useState(false);

  const addFrame = useAddFrame();
  const openUrl = useOpenUrl();

  useEffect(() => {
    if (!isFrameReady) {
      setFrameReady();
    }
  }, [setFrameReady, isFrameReady]);

  const handleAddFrame = useCallback(async () => {
    const frameAdded = await addFrame();
    setFrameAdded(Boolean(frameAdded));
  }, [addFrame]);

  const saveFrameButton = useMemo(() => {
    if (context && !context.client.added) {
      return (
        <button
          onClick={handleAddFrame}
          className="text-primary text-sm font-medium px-3 py-1 rounded-md hover:bg-primary/10 transition-colors"
        >
          + Save
        </button>
      );
    }

    if (frameAdded) {
      return (
        <div className="flex items-center space-x-1 text-sm font-medium text-primary animate-fade-in">
          <span>✓</span>
          <span>Saved</span>
        </div>
      );
    }

    return null;
  }, [context, frameAdded, handleAddFrame]);

  // Mock data for demonstration
  const mockCreators = [
    {
      id: "1",
      name: "CryptoArt Creator",
      bio: "Digital artist exploring the intersection of AI and blockchain",
      profilePictureUrl: "https://res.cloudinary.com/demo/image/upload/w_100,h_100,c_fill/sample.jpg",
      keyPrice: "0.05 ETH",
      memberCount: 127,
    },
    {
      id: "2", 
      name: "DeFi Researcher",
      bio: "Sharing alpha on the latest DeFi protocols and yield strategies",
      profilePictureUrl: "https://res.cloudinary.com/demo/image/upload/w_100,h_100,c_fill/sample.jpg",
      keyPrice: "0.08 ETH",
      memberCount: 89,
    },
  ];

  const mockAccessKeys = [
    {
      id: "1",
      roomName: "Alpha Trading Signals",
      creatorName: "TraderPro",
      price: "0.12 ETH",
      owned: true,
      listed: false,
    },
    {
      id: "2",
      roomName: "NFT Drops & Analysis", 
      creatorName: "NFTExpert",
      price: "0.07 ETH",
      owned: false,
      listed: true,
    },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-bg text-text">
      <div className="w-full max-w-md mx-auto px-4 py-3">
        <header className="flex justify-between items-center mb-6 h-11">
          <div>
            <Wallet className="z-10">
              <ConnectWallet>
                <Name className="text-inherit" />
              </ConnectWallet>
              <WalletDropdown>
                <Identity className="px-4 pt-3 pb-2" hasCopyAddressOnClick>
                  <Avatar />
                  <Name />
                  <Address />
                  <EthBalance />
                </Identity>
                <WalletDropdownDisconnect />
              </WalletDropdown>
            </Wallet>
          </div>
          <div>{saveFrameButton}</div>
        </header>

        <div className="mb-6">
          <h1 className="text-heading text-text mb-2">KeyChat</h1>
          <p className="text-body text-muted">Unlock exclusive creator communities and trade access like a pro.</p>
        </div>

        <nav className="flex space-x-1 mb-6 bg-surface rounded-lg p-1">
          <button
            onClick={() => setActiveTab("marketplace")}
            className={`flex-1 py-2 px-3 rounded-md text-sm font-medium transition-colors ${
              activeTab === "marketplace" 
                ? "bg-primary text-white" 
                : "text-muted hover:text-text"
            }`}
          >
            Marketplace
          </button>
          <button
            onClick={() => setActiveTab("my-keys")}
            className={`flex-1 py-2 px-3 rounded-md text-sm font-medium transition-colors ${
              activeTab === "my-keys" 
                ? "bg-primary text-white" 
                : "text-muted hover:text-text"
            }`}
          >
            My Keys
          </button>
          <button
            onClick={() => setActiveTab("creators")}
            className={`flex-1 py-2 px-3 rounded-md text-sm font-medium transition-colors ${
              activeTab === "creators" 
                ? "bg-primary text-white" 
                : "text-muted hover:text-text"
            }`}
          >
            Creators
          </button>
        </nav>

        <main className="flex-1">
          {activeTab === "marketplace" && (
            <div className="space-y-4 animate-fade-in">
              <div className="flex justify-between items-center">
                <h2 className="text-xl font-semibold">Access Keys</h2>
                <MarketplaceFilter />
              </div>
              <div className="space-y-3">
                {mockAccessKeys.map((key) => (
                  <AccessKeyCard key={key.id} accessKey={key} />
                ))}
              </div>
            </div>
          )}

          {activeTab === "my-keys" && (
            <div className="space-y-4 animate-fade-in">
              <div className="flex justify-between items-center">
                <h2 className="text-xl font-semibold">My Access Keys</h2>
                <button
                  onClick={() => setShowCreateForm(true)}
                  className="btn-primary text-sm"
                >
                  Create Room
                </button>
              </div>
              <div className="space-y-3">
                {mockAccessKeys.filter(key => key.owned).map((key) => (
                  <AccessKeyCard key={key.id} accessKey={key} />
                ))}
              </div>
            </div>
          )}

          {activeTab === "creators" && (
            <div className="space-y-4 animate-fade-in">
              <h2 className="text-xl font-semibold">Featured Creators</h2>
              <div className="space-y-3">
                {mockCreators.map((creator) => (
                  <CreatorCard key={creator.id} creator={creator} />
                ))}
              </div>
            </div>
          )}

          {showCreateForm && (
            <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
              <div className="bg-surface rounded-lg p-6 w-full max-w-md animate-slide-up">
                <CreateChatRoomForm onClose={() => setShowCreateForm(false)} />
              </div>
            </div>
          )}
        </main>

        <footer className="mt-6 pt-4 flex justify-center">
          <button
            className="text-muted text-xs hover:text-text transition-colors"
            onClick={() => openUrl("https://base.org/builders/minikit")}
          >
            Built on Base with MiniKit
          </button>
        </footer>
      </div>
    </div>
  );
}
