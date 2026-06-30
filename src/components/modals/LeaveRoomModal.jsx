import { Modal, Button } from '../common';

const LeaveRoomModal = ({ isOpen, onClose, onConfirm }) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Leave Room?" size="sm">
      <div className="text-center space-y-4">
        <p className="text-gray-300">
          Are you sure you want to leave the room? This action cannot be undone.
        </p>
        <div className="flex gap-3">
          <Button variant="outline" className="flex-1" onClick={onClose}>
            Stay
          </Button>
          <Button variant="danger" className="flex-1" onClick={onConfirm}>
            Leave Room
          </Button>
        </div>
      </div>
    </Modal>
  );
};

export default LeaveRoomModal;
