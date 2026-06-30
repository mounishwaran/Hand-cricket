import { Modal, Button } from '../common';

const SubstituteModal = ({
  isOpen,
  onClose,
  onConfirm,
  players = [],
  currentPlayer = null,
}) => {
  const [selectedPlayer, setSelectedPlayer] = useState(null);

  const handleConfirm = () => {
    if (selectedPlayer) {
      onConfirm(selectedPlayer);
      onClose();
      setSelectedPlayer(null);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Substitute Player" size="md">
      <div className="space-y-4">
        <div>
          <p className="text-sm text-gray-400 mb-2">Current Player</p>
          <div className="p-3 bg-white/5 rounded-xl">
            <p className="text-white font-medium">{currentPlayer?.name}</p>
          </div>
        </div>

        <div>
          <p className="text-sm text-gray-400 mb-2">Select Replacement</p>
          <div className="space-y-2 max-h-48 overflow-y-auto">
            {players
              .filter((p) => p.id !== currentPlayer?.id)
              .map((player) => (
                <button
                  key={player.id}
                  onClick={() => setSelectedPlayer(player)}
                  className={`w-full p-3 rounded-xl text-left transition-all ${
                    selectedPlayer?.id === player.id
                      ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white'
                      : 'bg-white/5 text-gray-300 hover:bg-white/10'
                  }`}
                >
                  <p className="font-medium">{player.name}</p>
                </button>
              ))}
          </div>
        </div>

        <div className="flex gap-3 pt-4">
          <Button variant="outline" className="flex-1" onClick={onClose}>
            Cancel
          </Button>
          <Button
            variant="primary"
            className="flex-1"
            onClick={handleConfirm}
            disabled={!selectedPlayer}
          >
            Confirm
          </Button>
        </div>
      </div>
    </Modal>
  );
};

export default SubstituteModal;
