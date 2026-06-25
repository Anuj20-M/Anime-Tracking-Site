import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Container, Row, Col, Card, Badge, Button, Modal, Form } from 'react-bootstrap';
import { FaUsers, FaPlus, FaSignInAlt, FaSignOutAlt, FaComments } from 'react-icons/fa';
import { useApp } from '../context/AppContext';

export default function Clubs() {
  const { clubs, user, joinClub, leaveClub } = useApp();
  const [showCreate, setShowCreate] = useState(false);
  const [newClub, setNewClub] = useState({ name: '', description: '' });

  const handleCreateClub = () => {
    if (newClub.name.trim()) {
      // In a real app this would go to a backend
      setShowCreate(false);
      setNewClub({ name: '', description: '' });
    }
  };

  const isMember = (club) => club.members.includes(user.username);

  return (
    <Container fluid className="page-clubs">
      <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-2">
        <h2 className="page-title">Community Clubs</h2>
        <Button className="btn-gradient" onClick={() => setShowCreate(true)}>
          <FaPlus className="me-2" /> Create Club
        </Button>
      </div>

      <Row className="g-4">
        {clubs.map(club => (
          <Col key={club.id} xs={12} md={6} lg={4}>
            <Card className="club-card h-100">
              <Card.Body className="d-flex flex-column">
                <div className="club-header">
                  <span className="club-icon">{club.cover}</span>
                  <div>
                    <Card.Title className="club-name">{club.name}</Card.Title>
                    <div className="d-flex align-items-center gap-2">
                      <Badge className="member-badge">
                        <FaUsers className="me-1" /> {club.members.length} members
                      </Badge>
                      <Badge className="discussion-badge">
                        <FaComments className="me-1" /> {club.discussions.length} posts
                      </Badge>
                    </div>
                  </div>
                </div>
                <Card.Text className="club-desc mt-2">{club.description}</Card.Text>
                <div className="club-members mt-2">
                  <small className="text-muted">Members: </small>
                  {club.members.slice(0, 5).map((m, i) => (
                    <Badge key={i} className="member-chip">{m}</Badge>
                  ))}
                  {club.members.length > 5 && (
                    <Badge className="member-chip">+{club.members.length - 5}</Badge>
                  )}
                </div>
                <div className="mt-auto pt-3 d-flex gap-2">
                  <Link to={`/club/${club.id}`} className="btn btn-outline-primary flex-grow-1">
                    View Club
                  </Link>
                  {isMember(club) ? (
                    <Button variant="outline-danger" onClick={() => leaveClub(club.id)}>
                      <FaSignOutAlt /> Leave
                    </Button>
                  ) : (
                    <Button className="btn-gradient" onClick={() => joinClub(club.id)}>
                      <FaSignInAlt className="me-1" /> Join
                    </Button>
                  )}
                </div>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>

      {/* Create Club Modal */}
      <Modal show={showCreate} onHide={() => setShowCreate(false)} centered className="app-modal">
        <Modal.Header closeButton>
          <Modal.Title>Create New Club</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form.Group className="mb-3">
            <Form.Label>Club Name</Form.Label>
            <Form.Control
              value={newClub.name}
              onChange={e => setNewClub(prev => ({ ...prev, name: e.target.value }))}
              placeholder="Enter club name"
            />
          </Form.Group>
          <Form.Group>
            <Form.Label>Description</Form.Label>
            <Form.Control
              as="textarea"
              rows={3}
              value={newClub.description}
              onChange={e => setNewClub(prev => ({ ...prev, description: e.target.value }))}
              placeholder="What's this club about?"
            />
          </Form.Group>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowCreate(false)}>Cancel</Button>
          <Button className="btn-gradient" onClick={handleCreateClub}>Create Club</Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
}
