import { Modal, Button } from "react-bootstrap";

const ConfirmModal = ({
  show,
  onHide,
  onConfirm,
  title
}) => {

  return (

    <Modal show={show} onHide={onHide}>

      <Modal.Header closeButton>

        <Modal.Title>
          {title || "Confirm"}
        </Modal.Title>

      </Modal.Header>

      <Modal.Footer>

        <Button
          variant="secondary"
          onClick={onHide}
        >
          Cancel
        </Button>

        <Button
          variant="danger"
          onClick={onConfirm}
        >
          Confirm
        </Button>

      </Modal.Footer>

    </Modal>

  );

};

export default ConfirmModal;