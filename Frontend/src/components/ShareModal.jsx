import { useState } from 'react';
import { Modal, Button, InputGroup, Form } from 'react-bootstrap';
import { FaShareAlt, FaCopy, FaCheck } from 'react-icons/fa';

export default function ShareModal({ show, onHide }) {
  const [copied, setCopied] = useState(false);
  const shareUrl = `${window.location.origin}/shared-watchlist/AnimeHero`;

  const handleCopy = () => {
    navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Modal show={show} onHide={onHide} centered className="app-modal">
      <Modal.Header closeButton>
        <Modal.Title><FaShareAlt className="me-2" />Share Watchlist</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <p className="text-muted">Share your watchlist with friends!</p>
        <InputGroup>
          <Form.Control value={shareUrl} readOnly />
          <Button
            variant={copied ? 'success' : 'primary'}
            onClick={handleCopy}
            className="btn-gradient"
          >
            {copied ? <><FaCheck className="me-1" /> Copied!</> : <><FaCopy className="me-1" /> Copy</>}
          </Button>
        </InputGroup>
        <div className="share-socials mt-3 d-flex gap-2">
          <Button variant="outline-primary" size="sm"
            onClick={() => window.open(`https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=Check out my watchlist!`)}>
            Twitter
          </Button>
          <Button variant="outline-primary" size="sm"
            onClick={() => window.open(`https://www.reddit.com/submit?url=${encodeURIComponent(shareUrl)}&title=My Watchlist`)}>
            Reddit
          </Button>
          <Button variant="outline-primary" size="sm"
            onClick={() => window.open(`https://wa.me/?text=${encodeURIComponent('Check out my watchlist! ' + shareUrl)}`)}>
            WhatsApp
          </Button>
        </div>
      </Modal.Body>
    </Modal>
  );
}
