"use client"

import { useState, useMemo } from "react"
import { useRouter } from "next/navigation"
import { 
  Users, Search, Filter, Plus, Edit, Trash2, Eye, Globe, 
  Building2, UserCheck, Shield, MoreVertical, CheckSquare, 
  Square, X, Save, XCircle
} from "lucide-react"
import { ShinyButton } from "@/components/ui/shiny-button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { useAuth } from "@/components/providers/auth-provider"
import type { User, UserRole } from "@/lib/types/user"
import Link from "next/link"

type UserFilter = "all" | "admin" | "company" | "user"

export default function AdminUsersPage() {
  const router = useRouter()
  const { users, companies, currentUser, isHydrated, updateUser, deleteUser, createUser } = useAuth()
  const [searchQuery, setSearchQuery] = useState("")
  const [roleFilter, setRoleFilter] = useState<UserFilter>("all")
  const [selectedUsers, setSelectedUsers] = useState<Set<string>>(new Set())
  const [editingUser, setEditingUser] = useState<User | null>(null)
  const [showAddModal, setShowAddModal] = useState(false)
  const [newUserData, setNewUserData] = useState({
    email: "",
    displayName: "",
    role: "user" as UserRole,
    companyId: "",
  })

  if (!isHydrated) {
    return (
      <div className="container mx-auto flex min-h-[60vh] flex-col items-center justify-center gap-6 px-4 py-20 text-center">
        <p className="text-lg text-muted-foreground">Loading...</p>
      </div>
    )
  }

  if (!currentUser?.role || currentUser.role !== "admin") {
    return (
      <div className="container mx-auto flex min-h-[60vh] flex-col items-center justify-center gap-6 px-4 py-20 text-center">
        <p className="text-lg text-muted-foreground">Access denied. Admin access required.</p>
        <ShinyButton onClick={() => router.push("/signin")}>Sign In</ShinyButton>
      </div>
    )
  }

  // Filter and search users
  const filteredUsers = useMemo(() => {
    let filtered = [...users]

    // Role filter
    if (roleFilter !== "all") {
      filtered = filtered.filter((user) => user.role === roleFilter)
    }

    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      filtered = filtered.filter(
        (user) =>
          user.email.toLowerCase().includes(query) ||
          user.displayName.toLowerCase().includes(query) ||
          (user.companyId && companies.find((c) => c.id === user.companyId)?.name.toLowerCase().includes(query))
      )
    }

    return filtered.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
  }, [users, roleFilter, searchQuery, companies])

  const getCompanyName = (companyId?: string) => {
    if (!companyId) return "—"
    const company = companies.find((c) => c.id === companyId)
    return company?.name || "Unknown"
  }

  const getCompanySlug = (companyId?: string) => {
    if (!companyId) return null
    const company = companies.find((c) => c.id === companyId)
    return company?.slug || null
  }

  const handleSelectUser = (userId: string) => {
    setSelectedUsers((prev) => {
      const newSet = new Set(prev)
      if (newSet.has(userId)) {
        newSet.delete(userId)
      } else {
        newSet.add(userId)
      }
      return newSet
    })
  }

  const handleSelectAll = () => {
    if (selectedUsers.size === filteredUsers.length) {
      setSelectedUsers(new Set())
    } else {
      setSelectedUsers(new Set(filteredUsers.map((u) => u.id)))
    }
  }

  const handleDeleteUser = (userId: string) => {
    if (confirm("Are you sure you want to delete this user?")) {
      deleteUser(userId)
      setSelectedUsers((prev) => {
        const newSet = new Set(prev)
        newSet.delete(userId)
        return newSet
      })
    }
  }

  const handleBulkDelete = () => {
    if (selectedUsers.size === 0) return
    if (confirm(`Are you sure you want to delete ${selectedUsers.size} user(s)?`)) {
      selectedUsers.forEach((userId) => deleteUser(userId))
      setSelectedUsers(new Set())
    }
  }

  const handleEditUser = (user: User) => {
    setEditingUser(user)
    setNewUserData({
      email: user.email,
      displayName: user.displayName,
      role: user.role,
      companyId: user.companyId || "",
    })
  }

  const handleSaveUser = () => {
    if (!editingUser) return
    updateUser(editingUser.id, {
      email: newUserData.email,
      displayName: newUserData.displayName,
      role: newUserData.role,
      companyId: newUserData.role === "company" ? newUserData.companyId : undefined,
    })
    setEditingUser(null)
  }

  const handleAddUser = () => {
    if (!newUserData.email || !newUserData.displayName) {
      alert("Please fill in all required fields")
      return
    }
    const result = createUser({
      email: newUserData.email,
      displayName: newUserData.displayName,
      role: newUserData.role,
      companyId: newUserData.role === "company" ? newUserData.companyId : undefined,
    })
    if (result) {
      setShowAddModal(false)
      setNewUserData({ email: "", displayName: "", role: "user", companyId: "" })
    }
  }

  const getRoleIcon = (role: UserRole) => {
    switch (role) {
      case "admin":
        return <Shield className="h-4 w-4 text-primary" />
      case "company":
        return <Building2 className="h-4 w-4 text-primary" />
      default:
        return <UserCheck className="h-4 w-4 text-muted-foreground" />
    }
  }

  const getRoleBadgeColor = (role: UserRole) => {
    switch (role) {
      case "admin":
        return "bg-primary/20 text-primary"
      case "company":
        return "bg-blue-500/20 text-blue-400"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  return (
    <div className="container mx-auto px-4 py-16 md:py-20">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold">User Management</h1>
          <p className="mt-2 text-muted-foreground">Manage all users, companies, and admins</p>
        </div>
        <ShinyButton onClick={() => setShowAddModal(true)}>
          <Plus className="mr-2 h-4 w-4" />
          Add User
        </ShinyButton>
      </div>

      {/* Filters and Search */}
      <Card className="mb-6 border border-white/10 bg-gradient-to-b from-white/5 to-transparent">
        <CardContent className="p-4">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="relative flex-1 md:max-w-md">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search by email, name, or company..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex items-center gap-2">
              <Filter className="h-4 w-4 text-muted-foreground" />
              <select
                value={roleFilter}
                onChange={(e) => setRoleFilter(e.target.value as UserFilter)}
                className="rounded-md border border-input bg-background px-3 py-2 text-sm"
              >
                <option value="all">All Users</option>
                <option value="admin">Admins</option>
                <option value="company">Companies</option>
                <option value="user">Users</option>
              </select>
            </div>
          </div>

          {/* Bulk Actions */}
          {selectedUsers.size > 0 && (
            <div className="mt-4 flex items-center gap-4 rounded-lg border border-primary/20 bg-primary/10 p-3">
              <span className="text-sm text-muted-foreground">
                {selectedUsers.size} user(s) selected
              </span>
              <div className="flex gap-2">
                <button
                  onClick={handleBulkDelete}
                  className="flex items-center gap-2 rounded-md bg-destructive/20 px-3 py-1.5 text-sm text-destructive transition hover:bg-destructive/30"
                >
                  <Trash2 className="h-4 w-4" />
                  Delete Selected
                </button>
                <button
                  onClick={() => setSelectedUsers(new Set())}
                  className="flex items-center gap-2 rounded-md bg-muted px-3 py-1.5 text-sm text-muted-foreground transition hover:bg-muted/80"
                >
                  <X className="h-4 w-4" />
                  Clear Selection
                </button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Users Table */}
      <Card className="border border-white/10 bg-gradient-to-b from-white/5 to-transparent">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="h-5 w-5" />
            Users ({filteredUsers.length})
          </CardTitle>
          <CardDescription>
            Showing {filteredUsers.length} of {users.length} total users
          </CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="border-b border-border/40 bg-muted/30">
                <tr>
                  <th className="px-4 py-3 text-left">
                    <button
                      onClick={handleSelectAll}
                      className="flex items-center justify-center"
                    >
                      {selectedUsers.size === filteredUsers.length && filteredUsers.length > 0 ? (
                        <CheckSquare className="h-4 w-4" />
                      ) : (
                        <Square className="h-4 w-4" />
                      )}
                    </button>
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-semibold">User</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold">Role</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold">Company</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold">Portfolio URL</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold">Marketplace</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold">Created</th>
                  <th className="px-4 py-3 text-right text-sm font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredUsers.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="px-4 py-12 text-center text-muted-foreground">
                      No users found matching your criteria.
                    </td>
                  </tr>
                ) : (
                  filteredUsers.map((user) => {
                    const companySlug = getCompanySlug(user.companyId)
                    const isEditing = editingUser?.id === user.id

                    return (
                      <tr
                        key={user.id}
                        className="border-b border-border/20 transition hover:bg-muted/20"
                      >
                        <td className="px-4 py-3">
                          <button
                            onClick={() => handleSelectUser(user.id)}
                            className="flex items-center justify-center"
                          >
                            {selectedUsers.has(user.id) ? (
                              <CheckSquare className="h-4 w-4 text-primary" />
                            ) : (
                              <Square className="h-4 w-4" />
                            )}
                          </button>
                        </td>
                        <td className="px-4 py-3">
                          {isEditing ? (
                            <div className="space-y-2">
                              <Input
                                value={newUserData.email}
                                onChange={(e) =>
                                  setNewUserData({ ...newUserData, email: e.target.value })
                                }
                                placeholder="Email"
                                className="h-8"
                              />
                              <Input
                                value={newUserData.displayName}
                                onChange={(e) =>
                                  setNewUserData({ ...newUserData, displayName: e.target.value })
                                }
                                placeholder="Display Name"
                                className="h-8"
                              />
                            </div>
                          ) : (
                            <div>
                              <div className="font-medium">{user.displayName}</div>
                              <div className="text-sm text-muted-foreground">{user.email}</div>
                            </div>
                          )}
                        </td>
                        <td className="px-4 py-3">
                          {isEditing ? (
                            <select
                              value={newUserData.role}
                              onChange={(e) =>
                                setNewUserData({ ...newUserData, role: e.target.value as UserRole })
                              }
                              className="rounded-md border border-input bg-background px-2 py-1 text-sm"
                            >
                              <option value="user">User</option>
                              <option value="company">Company</option>
                              <option value="admin">Admin</option>
                            </select>
                          ) : (
                            <div className="flex items-center gap-2">
                              {getRoleIcon(user.role)}
                              <span
                                className={`rounded-full px-2 py-1 text-xs font-semibold ${getRoleBadgeColor(
                                  user.role
                                )}`}
                              >
                                {user.role}
                              </span>
                            </div>
                          )}
                        </td>
                        <td className="px-4 py-3">
                          {isEditing && newUserData.role === "company" ? (
                            <select
                              value={newUserData.companyId}
                              onChange={(e) =>
                                setNewUserData({ ...newUserData, companyId: e.target.value })
                              }
                              className="w-full rounded-md border border-input bg-background px-2 py-1 text-sm"
                            >
                              <option value="">Select Company</option>
                              {companies.map((c) => (
                                <option key={c.id} value={c.id}>
                                  {c.name}
                                </option>
                              ))}
                            </select>
                          ) : (
                            <div className="text-sm">
                              {user.companyId ? getCompanyName(user.companyId) : "—"}
                            </div>
                          )}
                        </td>
                        <td className="px-4 py-3">
                          {companySlug ? (
                            <Link
                              href={`/company/${companySlug}`}
                              target="_blank"
                              className="flex items-center gap-1 text-sm text-primary hover:underline"
                            >
                              <Globe className="h-3 w-3" />
                              View Portfolio
                            </Link>
                          ) : (
                            <span className="text-sm text-muted-foreground">—</span>
                          )}
                        </td>
                        <td className="px-4 py-3">
                          <Link
                            href="/marketplace"
                            target="_blank"
                            className="flex items-center gap-1 text-sm text-blue-400 hover:underline"
                          >
                            <Globe className="h-3 w-3" />
                            Marketplace
                          </Link>
                        </td>
                        <td className="px-4 py-3 text-sm text-muted-foreground">
                          {new Date(user.createdAt).toLocaleDateString()}
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center justify-end gap-2">
                            {isEditing ? (
                              <>
                                <button
                                  onClick={handleSaveUser}
                                  className="rounded-md bg-primary/20 p-1.5 text-primary transition hover:bg-primary/30"
                                >
                                  <Save className="h-4 w-4" />
                                </button>
                                <button
                                  onClick={() => setEditingUser(null)}
                                  className="rounded-md bg-muted p-1.5 text-muted-foreground transition hover:bg-muted/80"
                                >
                                  <XCircle className="h-4 w-4" />
                                </button>
                              </>
                            ) : (
                              <>
                                <button
                                  onClick={() => handleEditUser(user)}
                                  className="rounded-md bg-primary/20 p-1.5 text-primary transition hover:bg-primary/30"
                                  title="Edit"
                                >
                                  <Edit className="h-4 w-4" />
                                </button>
                                <Link
                                  href={`/marketplace`}
                                  target="_blank"
                                  className="rounded-md bg-blue-500/20 p-1.5 text-blue-400 transition hover:bg-blue-500/30"
                                  title="View Marketplace"
                                >
                                  <Eye className="h-4 w-4" />
                                </Link>
                                {user.id !== currentUser.id && (
                                  <button
                                    onClick={() => handleDeleteUser(user.id)}
                                    className="rounded-md bg-destructive/20 p-1.5 text-destructive transition hover:bg-destructive/30"
                                    title="Delete"
                                  >
                                    <Trash2 className="h-4 w-4" />
                                  </button>
                                )}
                              </>
                            )}
                          </div>
                        </td>
                      </tr>
                    )
                  })
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Add User Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <Card className="w-full max-w-md border border-white/10 bg-gradient-to-b from-white/10 to-transparent">
            <CardHeader>
              <CardTitle>Add New User</CardTitle>
              <CardDescription>Create a new user account</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="mb-2 block text-sm font-medium">Email</label>
                <Input
                  type="email"
                  value={newUserData.email}
                  onChange={(e) => setNewUserData({ ...newUserData, email: e.target.value })}
                  placeholder="user@example.com"
                />
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium">Display Name</label>
                <Input
                  type="text"
                  value={newUserData.displayName}
                  onChange={(e) => setNewUserData({ ...newUserData, displayName: e.target.value })}
                  placeholder="John Doe"
                />
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium">Role</label>
                <select
                  value={newUserData.role}
                  onChange={(e) => {
                    setNewUserData({ ...newUserData, role: e.target.value as UserRole, companyId: "" })
                  }}
                  className="w-full rounded-md border border-input bg-background px-3 py-2"
                >
                  <option value="user">User</option>
                  <option value="company">Company</option>
                  <option value="admin">Admin</option>
                </select>
              </div>
              {newUserData.role === "company" && (
                <div>
                  <label className="mb-2 block text-sm font-medium">Company</label>
                  <select
                    value={newUserData.companyId}
                    onChange={(e) => setNewUserData({ ...newUserData, companyId: e.target.value })}
                    className="w-full rounded-md border border-input bg-background px-3 py-2"
                  >
                    <option value="">Select Company</option>
                    {companies.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>
              )}
              <div className="flex gap-2">
                <ShinyButton onClick={handleAddUser} className="flex-1">
                  Add User
                </ShinyButton>
                <button
                  onClick={() => {
                    setShowAddModal(false)
                    setNewUserData({ email: "", displayName: "", role: "user", companyId: "" })
                  }}
                  className="rounded-md border border-input bg-background px-4 py-2 text-sm transition hover:bg-muted"
                >
                  Cancel
                </button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}
