import { Card, ProgressBar, Button } from 'react-bootstrap';

export default function PollCard({ poll, onVote }) {
  return (
    <Card className="poll-card mb-3">
      <Card.Body>
        <h6 className="poll-question">{poll.question}</h6>
        <div className="poll-options">
          {poll.options.map((opt, i) => {
            const pct = poll.totalVotes > 0 ? Math.round((opt.votes / poll.totalVotes) * 100) : 0;
            return (
              <div key={i} className="poll-option mb-2">
                <div className="d-flex justify-content-between mb-1">
                  <span className="poll-option-text">{opt.text}</span>
                  <small className="poll-votes">{opt.votes} votes ({pct}%)</small>
                </div>
                <ProgressBar now={pct} className="poll-progress" />
                {onVote && (
                  <Button
                    size="sm"
                    variant="outline-primary"
                    className="poll-vote-btn mt-1"
                    onClick={() => onVote(i)}
                  >
                    Vote
                  </Button>
                )}
              </div>
            );
          })}
        </div>
        <small className="text-muted">{poll.totalVotes} total votes</small>
      </Card.Body>
    </Card>
  );
}
