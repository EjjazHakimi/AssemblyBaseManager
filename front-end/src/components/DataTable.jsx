import { Badge, Button, Card, Nav, Table } from 'react-bootstrap';
import { STORAGE_BASE } from '../api';
import '../css/DataTable.css';

export default function DataTable({
  activeTab,
  onTabChange,
  users = [],
  kits = [],
  onAdd,
  onEdit,
  onDelete,
}) {
  const isUsers = activeTab === 'users';

  const sortedUsers = [...users].sort(
    (a, b) => Number(a.userID) - Number(b.userID)
  );

  const sortedKits = [...kits].sort(
    (a, b) => Number(a.kitID) - Number(b.kitID)
  );
  return (
    <Card className="assembly-table-card shadow-sm">
      {/* Switcher + Add button */}
      <Card.Header className="assembly-table-card__header d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3 py-3">
        <Nav
          variant="tabs"
          activeKey={activeTab}
          onSelect={(key) => key && onTabChange(key)}
          className="assembly-table-tabs border-0"
        >
          <Nav.Item>
            <Nav.Link eventKey="users" className="d-flex align-items-center gap-2">
              Users <Badge bg="secondary">{users.length}</Badge>
            </Nav.Link>
          </Nav.Item>
          <Nav.Item>
            <Nav.Link eventKey="kits" className="d-flex align-items-center gap-2">
              Kits <Badge bg="secondary">{kits.length}</Badge>
            </Nav.Link>
          </Nav.Item>
        </Nav>

        <Button
          variant="warning"
          size="sm"
          className="fw-semibold"
          onClick={() => onAdd(activeTab)}
        >
          + Add {isUsers ? 'User' : 'Kit'}
        </Button>
      </Card.Header>

      {/* Responsive table */}
      <Card.Body className="p-0">
        <Table responsive hover variant="dark" className="assembly-table align-middle">
          <thead>
            {isUsers ? (
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th className="text-end">Actions</th>
              </tr>
            ) : (
              <tr>
                <th>ID</th>
                <th>Image</th>
                <th>Kit Name</th>
                <th>Class</th>
                <th>User ID</th>
                <th className="text-end">Actions</th>
              </tr>
            )}
          </thead>

          <tbody>
            {isUsers ? (
              sortedUsers.length === 0 ? (
                <tr>
                  <td colSpan={4} className="text-center text-secondary py-4">
                    No users found.
                  </td>
                </tr>
              ) : (
                sortedUsers.map((user) => (
                  <tr key={user.userID}>
                    <td>{user.userID}</td>
                    <td className="fw-semibold">{user.name}</td>
                    <td>{user.email}</td>
                    <td className="assembly-table__actions text-end">
                      <Button
                        variant="outline-warning"
                        size="sm"
                        className="me-2"
                        onClick={() => onEdit('users', user)}
                      >
                        Update
                      </Button>
                      <Button
                        variant="outline-danger"
                        size="sm"
                        onClick={() => onDelete('users', user.userID)}
                      >
                        Delete
                      </Button>
                    </td>
                  </tr>
                ))
              )
            ) : sortedKits.length === 0 ? (
              <tr>
                <td colSpan={6} className="text-center text-secondary py-4">
                  No kits found.
                </td>
              </tr>
            ) : (
              sortedKits.map((kit) => (
                <tr key={kit.kitID}>
                  <td>{kit.kitID}</td>
                  <td>
                    {kit.kitImagePath ? (
                      <img
                        src={`${STORAGE_BASE}/${kit.kitImagePath}`}
                        alt={kit.kitName}
                        className="assembly-table__thumb"
                      />
                    ) : (
                      <span className="text-secondary small">No image</span>
                    )}
                  </td>
                  <td className="fw-semibold">{kit.kitName}</td>
                  <td>
                    <Badge bg={kit.kitClass === 'Real Grade' ? 'danger' : kit.kitClass === 'Master Grade' ? 'warning' : 'info'}>
                      {kit.kitClass}
                    </Badge>
                  </td>
                  <td>{kit.userID}</td>
                  <td className="assembly-table__actions text-end">
                    <Button
                      variant="outline-warning"
                      size="sm"
                      className="me-2"
                      onClick={() => onEdit('kits', kit)}
                    >
                      Update
                    </Button>
                    <Button
                      variant="outline-danger"
                      size="sm"
                      onClick={() => onDelete('kits', kit.kitID)}
                    >
                      Delete
                    </Button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </Table>
      </Card.Body>
    </Card>
  );
}