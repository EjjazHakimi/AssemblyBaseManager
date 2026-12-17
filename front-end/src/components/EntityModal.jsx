import { useEffect, useState } from 'react';
import { Alert, Button, Form, Modal } from 'react-bootstrap';

const EMPTY_USER = { name: '', email: '', password: '' };
const EMPTY_KIT = { userID: '1', kitName: '', kitClass: 'High Grade', imageFile: null };

const KIT_CLASSES = [
  { value: 'Real Grade', label: 'Real Grade (RG)' },
  { value: 'High Grade', label: 'High Grade (HG)' },
  { value: 'Master Grade', label: 'Master Grade (MG)' },
];

export default function EntityModal({
  show,
  mode, // 'create' | 'update'
  entityType, // 'users' | 'kits'
  initialData, // null when creating, object when updating
  onClose,
  onSubmit,
}) {
  const isUsers = entityType === 'users';
  const isUpdate = mode === 'update';

  const [formData, setFormData] = useState(isUsers ? EMPTY_USER : EMPTY_KIT);
  const [formError, setFormError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    setFormError('');
    if (isUpdate && initialData) {
      if (isUsers) {
        setFormData({
          name: initialData.name ?? '',
          email: initialData.email ?? '',
          password: '', // leave blank unless changing password
        });
      } else {
        setFormData({
          userID: String(initialData.userID ?? '1'),
          kitName: initialData.kitName ?? '',
          kitClass: initialData.kitClass ?? 'High Grade',
          imageFile: null,
        });
      }
    } else {
      setFormData(isUsers ? EMPTY_USER : EMPTY_KIT);
    }
  }, [show, mode, entityType, initialData, isUsers, isUpdate]);

  async function handleFormSubmit(e) {
    e.preventDefault();
    setFormError('');
    setSubmitting(true);

    try {
      await onSubmit(formData);
      onClose();
    } catch (err) {
      const firstValidationError = err?.errors
        ? Object.values(err.errors)[0]?.[0]
        : null;
      setFormError(firstValidationError || err?.message || 'Could not save changes.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <Modal show={show} onHide={onClose} centered contentClassName="bg-dark text-light border-secondary">
      <Modal.Header closeButton closeVariant="white" className="border-secondary">
        <Modal.Title>
          {isUpdate ? 'Update' : 'Add'} {isUsers ? 'User' : 'Kit'}
        </Modal.Title>
      </Modal.Header>

      <Form onSubmit={handleFormSubmit}>
        <Modal.Body>
          {formError && (
            <Alert variant="danger" className="py-2">
              {formError}
            </Alert>
          )}

          {isUsers ? (
            <>
              <Form.Group className="mb-3">
                <Form.Label>Name</Form.Label>
                <Form.Control
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Email</Form.Label>
                <Form.Control
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                />
              </Form.Group>

              <Form.Group className="mb-2">
                <Form.Label>
                  Password {isUpdate && <span className="text-secondary small">(leave blank to keep current)</span>}
                </Form.Label>
                <Form.Control
                  type="password"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  required={!isUpdate}
                />
              </Form.Group>
            </>
          ) : (
            <>
              {!isUpdate && (
                <Form.Group className="mb-3">
                  <Form.Label>User ID</Form.Label>
                  <Form.Control
                    type="number"
                    value={formData.userID}
                    onChange={(e) => setFormData({ ...formData, userID: e.target.value })}
                    required
                  />
                </Form.Group>
              )}

              <Form.Group className="mb-3">
                <Form.Label>Kit Name</Form.Label>
                <Form.Control
                  type="text"
                  value={formData.kitName}
                  onChange={(e) => setFormData({ ...formData, kitName: e.target.value })}
                  required
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Class</Form.Label>
                <Form.Select
                  value={formData.kitClass}
                  onChange={(e) => setFormData({ ...formData, kitClass: e.target.value })}
                >
                {KIT_CLASSES.map((item) => (
                  <option key={item.value} value={item.value}>
                    {item.label}
                  </option>
                ))}
                </Form.Select>
              </Form.Group>

              <Form.Group className="mb-2">
                <Form.Label>
                  Kit Image {isUpdate && <span className="text-secondary small">(optional replacement)</span>}
                </Form.Label>
                <Form.Control
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  onChange={(e) =>
                    setFormData({ ...formData, imageFile: e.target.files?.[0] || null })
                  }
                />
              </Form.Group>
            </>
          )}
        </Modal.Body>

        <Modal.Footer className="border-secondary">
          <Button variant="secondary" onClick={onClose} disabled={submitting}>
            Cancel
          </Button>
          <Button variant="warning" type="submit" disabled={submitting}>
            {submitting ? 'Saving...' : isUpdate ? 'Save Changes' : 'Create'}
          </Button>
        </Modal.Footer>
      </Form>
    </Modal>
  );
}