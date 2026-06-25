import { useState } from 'react';
import { Modal, Button, Form } from 'react-bootstrap';
import { FaClock } from 'react-icons/fa';

export default function ReminderModal({ show, onHide, onSave, showTitle }) {
  const [episode, setEpisode] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('20:00');

  const handleSave = () => {
    if (episode && date) {
      onSave({ showId: show, episode: parseInt(episode), date, time, showTitle });
      setEpisode('');
      setDate('');
      setTime('20:00');
      onHide();
    }
  };

  return (
    <Modal show={!!show} onHide={onHide} centered className="app-modal">
      <Modal.Header closeButton>
        <Modal.Title><FaClock className="me-2" />Set Reminder</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        {showTitle && <p className="text-muted">For: <strong>{showTitle}</strong></p>}
        <Form.Group className="mb-3">
          <Form.Label>Episode Number</Form.Label>
          <Form.Control
            type="number"
            min="1"
            value={episode}
            onChange={e => setEpisode(e.target.value)}
            placeholder="Episode #"
          />
        </Form.Group>
        <Form.Group className="mb-3">
          <Form.Label>Date</Form.Label>
          <Form.Control
            type="date"
            value={date}
            onChange={e => setDate(e.target.value)}
          />
        </Form.Group>
        <Form.Group className="mb-3">
          <Form.Label>Time</Form.Label>
          <Form.Control
            type="time"
            value={time}
            onChange={e => setTime(e.target.value)}
          />
        </Form.Group>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={onHide}>Cancel</Button>
        <Button variant="primary" onClick={handleSave} className="btn-gradient">
          Save Reminder
        </Button>
      </Modal.Footer>
    </Modal>
  );
}
