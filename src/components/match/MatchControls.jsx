import { Button } from '../common';

const MatchControls = ({
  onSubstitute,
  onEndMatch,
  canSubstitute = false,
  className = '',
}) => {
  return (
    <div className={`space-y-3 ${className}`}>
      {canSubstitute && (
        <Button variant="outline" className="w-full" onClick={onSubstitute}>
          🔄 Substitute Player
        </Button>
      )}
      <Button variant="danger" className="w-full" onClick={onEndMatch}>
        🚪 End Match
      </Button>
    </div>
  );
};

export default MatchControls;
