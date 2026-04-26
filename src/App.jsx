import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

const ROLES = { ADMIN: "admin", USER: "user" }

export default function App() {
  const [role, setRole] = useState(null)
  const [products, setProducts] = useState([
    { id: 1, name: "Product A", price: 100, status: "Active" },
    { id: 2, name: "Product B", price: 200, status: "Inactive" },
  ])
  const [form, setForm] = useState({ name: "", price: "" })
  const [editId, setEditId] = useState(null)

  if (!role) {
    return (
      <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <Card style={{ width: 340 }}>
          <CardHeader>
            <CardTitle>Login — Select Role</CardTitle>
          </CardHeader>
          <CardContent style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <Button onClick={() => setRole(ROLES.ADMIN)}>Login as Admin</Button>
            <Button variant="outline" onClick={() => setRole(ROLES.USER)}>Login as User</Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  const handleAdd = () => {
    if (!form.name || !form.price) return
    if (editId !== null) {
      setProducts(products.map(p => p.id === editId ? { ...p, ...form, price: Number(form.price) } : p))
      setEditId(null)
    } else {
      setProducts([...products, { id: Date.now(), name: form.name, price: Number(form.price), status: "Active" }])
    }
    setForm({ name: "", price: "" })
  }

  const handleDelete = (id) => setProducts(products.filter(p => p.id !== id))

  const handleEdit = (p) => {
    setForm({ name: p.name, price: p.price })
    setEditId(p.id)
  }

  return (
    <div style={{ maxWidth: 800, margin: "40px auto", padding: "0 16px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <h1 style={{ fontSize: 24, fontWeight: 600 }}>Product Dashboard</h1>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <Badge variant={role === ROLES.ADMIN ? "default" : "outline"}>
            {role === ROLES.ADMIN ? "Admin" : "User"}
          </Badge>
          <Button variant="outline" onClick={() => setRole(null)}>Logout</Button>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12, marginBottom: 24 }}>
        <Card>
          <CardContent style={{ paddingTop: 16 }}>
            <p style={{ fontSize: 13, color: "gray" }}>Total Products</p>
            <p style={{ fontSize: 24, fontWeight: 600 }}>{products.length}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent style={{ paddingTop: 16 }}>
            <p style={{ fontSize: 13, color: "gray" }}>Active</p>
            <p style={{ fontSize: 24, fontWeight: 600 }}>{products.filter(p => p.status === "Active").length}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent style={{ paddingTop: 16 }}>
            <p style={{ fontSize: 13, color: "gray" }}>Total Value</p>
            <p style={{ fontSize: 24, fontWeight: 600 }}>₹{products.reduce((a, p) => a + p.price, 0)}</p>
          </CardContent>
        </Card>
      </div>

      {role === ROLES.ADMIN && (
        <Card style={{ marginBottom: 24 }}>
          <CardHeader><CardTitle>{editId ? "Edit Product" : "Add Product"}</CardTitle></CardHeader>
          <CardContent style={{ display: "flex", gap: 8 }}>
            <Input placeholder="Product name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
            <Input placeholder="Price" type="number" value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} />
            <Button onClick={handleAdd}>{editId ? "Update" : "Add"}</Button>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader><CardTitle>Products</CardTitle></CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Price</TableHead>
                <TableHead>Status</TableHead>
                {role === ROLES.ADMIN && <TableHead>Actions</TableHead>}
              </TableRow>
            </TableHeader>
            <TableBody>
              {products.map(p => (
                <TableRow key={p.id}>
                  <TableCell>{p.name}</TableCell>
                  <TableCell>₹{p.price}</TableCell>
                  <TableCell><Badge variant={p.status === "Active" ? "default" : "outline"}>{p.status}</Badge></TableCell>
                  {role === ROLES.ADMIN && (
                    <TableCell style={{ display: "flex", gap: 8 }}>
                      <Button size="sm" variant="outline" onClick={() => handleEdit(p)}>Edit</Button>
                      <Button size="sm" variant="destructive" onClick={() => handleDelete(p.id)}>Delete</Button>
                    </TableCell>
                  )}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}