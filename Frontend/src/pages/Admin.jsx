import { useState } from 'react';
import { Container, Row, Col, Card, Table, Badge, Button, Form, Modal, Nav } from 'react-bootstrap';
import { FaCog, FaUsers, FaComments, FaFilm, FaTrash, FaBan, FaCheck, FaSearch } from 'react-icons/fa';
import { allUsers } from '../data/users';
import { useApp } from '../context/AppContext';

const roleBadgeColors = { admin: 'danger', moderator: 'warning', member: 'primary' };

export default function Admin() {
  const { shows, clubs } = useApp();
  const [activeTab, setActiveTab] = useState('users');
  const [searchTerm, setSearchTerm] = useState('');
  const [showDeleteModal, setShowDeleteModal] = useState(null);

  const filteredUsers = allUsers.filter(u =>
    u.username.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <Container fluid className="page-admin">
      <h2 className="page-title mb-4"><FaCog className="me-2" />Admin Panel</h2>

      <Nav variant="pills" className="admin-tabs mb-4">
        {[
          { key: 'users', label: 'Users', icon: <FaUsers /> },
          { key: 'discussions', label: 'Discussions', icon: <FaComments /> },
          { key: 'content', label: 'Content', icon: <FaFilm /> },
        ].map(tab => (
          <Nav.Item key={tab.key}>
            <Nav.Link active={activeTab === tab.key} onClick={() => setActiveTab(tab.key)} className="tab-link">
              {tab.icon} <span className="ms-1">{tab.label}</span>
            </Nav.Link>
          </Nav.Item>
        ))}
      </Nav>

      {/* Users Tab */}
      {activeTab === 'users' && (
        <Card className="admin-card">
          <Card.Body>
            <div className="d-flex justify-content-between align-items-center mb-3 flex-wrap gap-2">
              <h5 className="mb-0">User Management ({allUsers.length})</h5>
              <div className="admin-search">
                <FaSearch className="search-icon" />
                <Form.Control
                  placeholder="Search users..."
                  value={searchTerm}
                  onChange={e => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
            <div className="table-responsive">
              <Table className="admin-table">
                <thead>
                  <tr>
                    <th>User</th>
                    <th>Role</th>
                    <th>Status</th>
                    <th>Shows</th>
                    <th>Joined</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredUsers.map((u, i) => (
                    <tr key={i}>
                      <td>
                        <div className="d-flex align-items-center gap-2">
                          <span className="table-avatar">{u.avatar}</span>
                          <span>{u.username}</span>
                        </div>
                      </td>
                      <td><Badge bg={roleBadgeColors[u.role]}>{u.role}</Badge></td>
                      <td>
                        <Badge bg={u.status === 'active' ? 'success' : 'secondary'}>
                          {u.status}
                        </Badge>
                      </td>
                      <td>{u.shows}</td>
                      <td>{new Date(u.joinedDate).toLocaleDateString()}</td>
                      <td>
                        <div className="d-flex gap-1">
                          <Button size="sm" variant="outline-warning" title="Ban">
                            <FaBan />
                          </Button>
                          <Button size="sm" variant="outline-danger" title="Delete" onClick={() => setShowDeleteModal(u.username)}>
                            <FaTrash />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </div>
          </Card.Body>
        </Card>
      )}

      {/* Discussions Tab */}
      {activeTab === 'discussions' && (
        <Card className="admin-card">
          <Card.Body>
            <h5 className="mb-3">Discussion Moderation</h5>
            {clubs.flatMap(club =>
              club.discussions.map(disc => (
                <div key={disc.id} className="moderation-item">
                  <div className="d-flex justify-content-between align-items-start">
                    <div>
                      <Badge className="me-2">{club.name}</Badge>
                      <strong>{disc.title}</strong>
                      <p className="text-muted mb-0 mt-1">{disc.content.substring(0, 100)}...</p>
                      <small className="text-muted">
                        By {disc.author} • {new Date(disc.timestamp).toLocaleDateString()} • {disc.replies.length} replies
                      </small>
                    </div>
                    <div className="d-flex gap-1">
                      <Button size="sm" variant="outline-success" title="Approve"><FaCheck /></Button>
                      <Button size="sm" variant="outline-danger" title="Remove"><FaTrash /></Button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </Card.Body>
        </Card>
      )}

      {/* Content Tab */}
      {activeTab === 'content' && (
        <Card className="admin-card">
          <Card.Body>
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h5 className="mb-0">Content Management ({shows.length} shows)</h5>
              <Button className="btn-gradient" size="sm">Add Show</Button>
            </div>
            <div className="table-responsive">
              <Table className="admin-table">
                <thead>
                  <tr>
                    <th>Show</th>
                    <th>Genre</th>
                    <th>Year</th>
                    <th>Episodes</th>
                    <th>Rating</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {shows.map(show => (
                    <tr key={show.id}>
                      <td>
                        <div className="d-flex align-items-center gap-2">
                          <img src={show.cover} alt="" className="admin-show-thumb" />
                          <span>{show.title}</span>
                        </div>
                      </td>
                      <td>{show.genre.slice(0, 2).join(', ')}</td>
                      <td>{show.year}</td>
                      <td>{show.episodes}</td>
                      <td>⭐ {show.rating}</td>
                      <td>
                        <div className="d-flex gap-1">
                          <Button size="sm" variant="outline-primary">Edit</Button>
                          <Button size="sm" variant="outline-danger"><FaTrash /></Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </div>
          </Card.Body>
        </Card>
      )}

      {/* Delete Confirmation */}
      <Modal show={!!showDeleteModal} onHide={() => setShowDeleteModal(null)} centered className="app-modal">
        <Modal.Header closeButton>
          <Modal.Title>Delete User</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          Are you sure you want to delete <strong>{showDeleteModal}</strong>? This action cannot be undone.
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowDeleteModal(null)}>Cancel</Button>
          <Button variant="danger" onClick={() => setShowDeleteModal(null)}>Delete</Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
}
