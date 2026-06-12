import CreateEventForm from './CreateEventForm.jsx';
import Modal from '../ui/Modal.jsx';

function CreateEventModal({ isOpen, onClose, onCreate }) {
  const handleCreate = (eventData) => {
    onCreate(eventData);
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Create New Event" size="lg">
      <CreateEventForm onSubmit={handleCreate} onCancel={onClose} />
    </Modal>
  );
}

export default CreateEventModal;
