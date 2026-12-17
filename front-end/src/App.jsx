import { useEffect, useState } from 'react';
import { Alert, Button, Container, Modal, Spinner } from 'react-bootstrap';
import Header from './components/Header';
import DataTable from './components/DataTable';
import EntityModal from './components/EntityModal';
import {
  fetchUsers,
  createUser,
  updateUser,
  deleteUser,
  fetchKits,
  createKit,
  updateKit,
  deleteKit,
} from './api';

export default function App() {
  const [activeTab, setActiveTab] = useState('users');
  const [users, setUsers] = useState([]);
  const [kits, setKits] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');


  const [modalState, setModalState] = useState({
    show: false,
    mode: 'create', // 'create' | 'update'
    entityType: 'users', // 'users' | 'kits'
    item: null,
  });


  const [deleteTarget, setDeleteTarget] = useState(null); // { entityType, id }
  const [deleting, setDeleting] = useState(false);

  async function loadAllData() {
    setLoading(true);
    setError('');
    try {
      const [usersData, kitsData] = await Promise.all([fetchUsers(), fetchKits()]);
      setUsers(usersData);
      setKits(kitsData);
    } catch (err) {
      setError(err?.message || 'Unable to load data from the API.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadAllData();
  }, []);

  function handleAdd(type) {
    setModalState({
      show: true,
      mode: 'create',
      entityType: type,
      item: null,
    });
  }

  function handleEdit(type, item) {
    setModalState({
      show: true,
      mode: 'update',
      entityType: type,
      item,
    });
  }

  function handleDeleteRequest(type, id) {
    setDeleteTarget({ entityType: type, id });
  }

  async function handleModalSubmit(formData) {
    setError('');
    const { mode, entityType, item } = modalState;

    if (entityType === 'users') {
      if (mode === 'update') {
        const payload = {
          name: formData.name,
          email: formData.email,
        };

        if (formData.password.trim() !== '') {
          payload.password = formData.password;
        }
        await updateUser(item.userID, payload);
      } else {
        await createUser(formData);
      }
      const updatedUsers = await fetchUsers();
      setUsers(updatedUsers);
    } else {
      if (mode === 'update') {
        await updateKit(item.kitID, formData);
      } else {
        await createKit(formData);
      }
      const updatedKits = await fetchKits();
      setKits(updatedKits);
    }
  }

  async function handleConfirmDelete() {
    if (!deleteTarget) return;
    setDeleting(true);
    setError('');

    try {
      if (deleteTarget.entityType === 'users') {
        await deleteUser(deleteTarget.id);
        setUsers((prev) => prev.filter((u) => u.userID !== deleteTarget.id));
      } else {
        await deleteKit(deleteTarget.id);
        setKits((prev) => prev.filter((k) => k.kitID !== deleteTarget.id));
      }
      setDeleteTarget(null);
    } catch (err) {
      setError(err?.message || 'Delete failed.');
    } finally {
      setDeleting(false);
    }
  }

  return (
    <div className="bg-dark min-vh-100 pb-5">
      <Header lottieSrc="https://lottie.host/3b7bf5d1-141b-41cb-a653-ce2c5ee68626/3YmG6ErUB5.lottie" />

      <Container className="mt-4">
        {error && (
          <Alert variant="danger" dismissible onClose={() => setError('')}>
            {error}
          </Alert>
        )}

        {loading ? (
          <div className="text-center text-light py-5">
            <Spinner animation="border" variant="warning" role="status" className="me-2" />
            <span>Loading Assembly Base data...</span>
          </div>
        ) : (
          <DataTable
            activeTab={activeTab}
            onTabChange={setActiveTab}
            users={users}
            kits={kits}
            onAdd={handleAdd}
            onEdit={handleEdit}
            onDelete={handleDeleteRequest}
          />
        )}
      </Container>

      {/* Create / Update Modal */}
      <EntityModal
        show={modalState.show}
        mode={modalState.mode}
        entityType={modalState.entityType}
        initialData={modalState.item}
        onClose={() => setModalState((prev) => ({ ...prev, show: false }))}
        onSubmit={handleModalSubmit}
      />

      {/* Delete Confirmation Modal */}
      <Modal
        show={Boolean(deleteTarget)}
        onHide={() => !deleting && setDeleteTarget(null)}
        centered
        contentClassName="bg-dark text-light border-secondary"
      >
        <Modal.Header closeButton closeVariant="white" className="border-secondary">
          <Modal.Title>Confirm Delete</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          Are you sure you want to delete this{' '}
          <strong>{deleteTarget?.entityType === 'users' ? 'user' : 'kit'}</strong> (ID:{' '}
          <strong>{deleteTarget?.id}</strong>)? This cannot be undone.
        </Modal.Body>
        <Modal.Footer className="border-secondary">
          <Button
            variant="secondary"
            onClick={() => setDeleteTarget(null)}
            disabled={deleting}
          >
            Cancel
          </Button>
          <Button variant="danger" onClick={handleConfirmDelete} disabled={deleting}>
            {deleting ? 'Deleting...' : 'Delete'}
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
}

