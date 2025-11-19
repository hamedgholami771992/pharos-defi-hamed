import React, { useState } from 'react';
import Web3 from 'web3';
import Header from '../../components/header';
import Banner from '../../components/banner';
import './index.css'


export default function Wallet() {
  const [web3, setWeb3] = useState(null);
  const [account, setAccount] = useState('');
  const [balance, setBalance] = useState('');
  const [toAddress, setToAddress] = useState('');
  const [amount, setAmount] = useState('');

  const connectWallet = async () => {
    if (window.ethereum) {
      const w3 = new Web3(window.ethereum);
      await window.ethereum.request({ method: 'eth_requestAccounts' });
      const accounts = await w3.eth.getAccounts();
      setWeb3(w3);
      setAccount(accounts[0]);
      const bal = await w3.eth.getBalance(accounts[0]);
      setBalance(w3.utils.fromWei(bal, 'ether'));
    } else {
      alert('MetaMask not detected!');
    }
  };

  const sendEth = async () => {
    await web3.eth.sendTransaction({
      from: account,
      to: toAddress,
      value: web3.utils.toWei(amount, 'ether')
    });
    alert('Transaction sent!');
  };

  return (
    <div>
      <div className="header_section">
        <Header />
      </div>

      <div className="wallet-section">
        <div className="wallet-card">
          {!account && (
            <button className="wallet-btn" onClick={connectWallet}>
              Connect Wallet
            </button>
          )}

          {account && (
            <>
              <h2 className="wallet-title">My ETH Wallet</h2>
              <p className="wallet-info"><strong>Address:</strong> {account}</p>
              <p className="wallet-info"><strong>Balance:</strong> {balance} ETH</p>

              <input
                type="text"
                className="wallet-input"
                placeholder="Recipient address"
                value={toAddress}
                onChange={(e) => setToAddress(e.target.value)}
              />
              <input
                type="number"
                className="wallet-input"
                placeholder="Amount (ETH)"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
              />
              <button className="wallet-btn" onClick={sendEth}>
                Send ETH
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
