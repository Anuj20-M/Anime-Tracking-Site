import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Container, Row, Col, Card, Badge, Button, Form, Modal } from 'react-bootstrap';
import { FaArrowLeft, FaUsers, FaReply, FaPoll, FaPlus } from 'react-icons/fa';
import PollCard from '../components/PollCard';
import { useApp } from '../context/AppContext';

export default function ClubDetail() {
  const { id } = useParams();
  const { clubs, user, addDiscussion, addReply, votePoll, addPoll } = useApp();
  const club = clubs.find(c => c.id === parseInt(id));

  const [newPost, setNewPost] = useState({ title: '', content: '' });
  const [replyText, setReplyText] = useState({});
  const [showPollModal, setShowPollModal] = useState(false);
  const [newPoll, setNewPoll] = useState({ question: '', options: ['', ''] });

  if (!club) {
    return (
      <Container className="py-5 text-center">
        <h3>Club not found</h3>
        <Link to="/clubs" className="btn btn-gradient mt-3">Back to Clubs</Link>
      </Container>
    );
  }

  const handlePost = () => {
    if (newPost.title.trim() && newPost.content.trim()) {
      addDiscussion(club.id, {
        id: Date.now(),
        author: user.username,
        avatar: user.avatar,
        title: newPost.title,
        content: newPost.content,
        replies: [],
        timestamp: new Date().toISOString(),
      });
      setNewPost({ title: '', content: '' });
    }
  };

  const handleReply = (discussionId) => {
    if (replyText[discussionId]?.trim()) {
      addReply(club.id, discussionId, {
        author: user.username,
        avatar: user.avatar,
        content: replyText[discussionId],
      });
      setReplyText(prev => ({ ...prev, [discussionId]: '' }));
    }
  };

  const handleCreatePoll = () => {
    const validOptions = newPoll.options.filter(o => o.trim());
    if (newPoll.question.trim() && validOptions.length >= 2) {
      addPoll(club.id, {
        id: Date.now(),
        question: newPoll.question,
        options: validOptions.map(text => ({ text, votes: 0 })),
        totalVotes: 0,
      });
      setNewPoll({ question: '', options: ['', ''] });
      setShowPollModal(false);
    }
  };

  return (
    <Container fluid className="page-club-detail">
      <Link to="/clubs" className="back-link mb-3 d-inline-flex align-items-center gap-2">
        <FaArrowLeft /> Back to Clubs
      </Link>

      <div className="club-detail-header mb-4">
        <span className="club-detail-icon">{club.cover}</span>
        <div>
          <h2 className="page-title mb-1">{club.name}</h2>
          <p className="text-muted mb-0">{club.description}</p>
          <Badge className="member-badge mt-1"><FaUsers className="me-1" /> {club.members.length} members</Badge>
        </div>
      </div>

      <Row className="g-4">
        {/* Discussion Board */}
        <Col xs={12} lg={8}>
          <div className="detail-card mb-4">
            <h5>Start a Discussion</h5>
            <Form.Control
              className="mb-2"
              placeholder="Title"
              value={newPost.title}
              onChange={e => setNewPost(prev => ({ ...prev, title: e.target.value }))}
            />
            <Form.Control
              as="textarea"
              rows={2}
              placeholder="What's on your mind?"
              value={newPost.content}
              onChange={e => setNewPost(prev => ({ ...prev, content: e.target.value }))}
            />
            <Button className="btn-gradient mt-2" onClick={handlePost}>Post</Button>
          </div>

          {club.discussions.map(disc => (
            <Card key={disc.id} className="discussion-card mb-3">
              <Card.Body>
                <div className="d-flex align-items-center gap-2 mb-2">
                  <span className="disc-avatar">{disc.avatar}</span>
                  <strong>{disc.author}</strong>
                  <small className="text-muted ms-auto">
                    {new Date(disc.timestamp).toLocaleDateString()}
                  </small>
                </div>
                <h6 className="disc-title">{disc.title}</h6>
                <p className="disc-content">{disc.content}</p>

                {disc.replies.length > 0 && (
                  <div className="disc-replies">
                    {disc.replies.map((reply, i) => (
                      <div key={i} className="reply">
                        <span className="reply-avatar">{reply.avatar}</span>
                        <div>
                          <strong>{reply.author}</strong>
                          <p className="mb-0">{reply.content}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                <div className="reply-input mt-2 d-flex gap-2">
                  <Form.Control
                    size="sm"
                    placeholder="Write a reply..."
                    value={replyText[disc.id] || ''}
                    onChange={e => setReplyText(prev => ({ ...prev, [disc.id]: e.target.value }))}
                  />
                  <Button size="sm" className="btn-gradient" onClick={() => handleReply(disc.id)}>
                    <FaReply />
                  </Button>
                </div>
              </Card.Body>
            </Card>
          ))}
        </Col>

        {/* Sidebar: Polls & Members */}
        <Col xs={12} lg={4}>
          <div className="detail-card mb-4">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h5 className="mb-0"><FaPoll className="me-2" />Polls</h5>
              <Button size="sm" className="btn-gradient" onClick={() => setShowPollModal(true)}>
                <FaPlus className="me-1" /> New Poll
              </Button>
            </div>
            {club.polls.map(poll => (
              <PollCard
                key={poll.id}
                poll={poll}
                onVote={(optionIdx) => votePoll(club.id, poll.id, optionIdx)}
              />
            ))}
          </div>

          <div className="detail-card">
            <h5><FaUsers className="me-2" />Members ({club.members.length})</h5>
            <div className="member-list">
              {club.members.map((member, i) => (
                <Badge key={i} className="member-chip">{member}</Badge>
              ))}
            </div>
          </div>
        </Col>
      </Row>

      {/* Create Poll Modal */}
      <Modal show={showPollModal} onHide={() => setShowPollModal(false)} centered className="app-modal">
        <Modal.Header closeButton>
          <Modal.Title>Create Poll</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form.Group className="mb-3">
            <Form.Label>Question</Form.Label>
            <Form.Control
              value={newPoll.question}
              onChange={e => setNewPoll(prev => ({ ...prev, question: e.target.value }))}
              placeholder="Ask a question..."
            />
          </Form.Group>
          {newPoll.options.map((opt, i) => (
            <Form.Group key={i} className="mb-2">
              <Form.Control
                value={opt}
                onChange={e => {
                  const opts = [...newPoll.options];
                  opts[i] = e.target.value;
                  setNewPoll(prev => ({ ...prev, options: opts }));
                }}
                placeholder={`Option ${i + 1}`}
              />
            </Form.Group>
          ))}
          <Button
            size="sm"
            variant="outline-secondary"
            onClick={() => setNewPoll(prev => ({ ...prev, options: [...prev.options, ''] }))}
          >
            <FaPlus className="me-1" /> Add Option
          </Button>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowPollModal(false)}>Cancel</Button>
          <Button className="btn-gradient" onClick={handleCreatePoll}>Create Poll</Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
}
