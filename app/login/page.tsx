'use client'
import { useState } from "react";
import Modal, { ModalSize } from "../component/modal";
import DataTable, { Column } from "../component/DataTable";

interface User {
  id: number;
  name: string;
  email: string;
  status: 'Active' | 'Inactive';
}


import { Tabs, TabItem } from '../component/Tabs';
import { Pagination } from "../component/Pagination";

const ProfilePage = () => {
  const myTabs: TabItem[] = [
    {
      id: 'info',
      label: 'General Info',
      content: <div className="p-3">This is your basic profile data.</div>
    },
    {
      id: 'security',
      label: 'Security',
      content: <div className="p-3">Manage your password and 2FA.<input type="text" /></div>
    },
    {
      id: 'billing',
      label: 'Billing',
      content: <div className="p-3">View your recent invoices.</div>,
      disabled: true // Example of a disabled tab
    }
  ];

  return (
    <div className="container mt-5">
      <h2 className="mb-4">Account Settings</h2>
      <Tabs tabs={myTabs} variant="pills" />
    </div>
  );
};


export default function Login() {
    const [open, setOpen] = useState(false);

    const users: User[] = [
        { id: 1, name: 'John Doe', email: 'john@example.com', status: 'Active' },
        { id: 2, name: 'Jane Smith', email: 'jane@example.com', status: 'Inactive' },
    ];

    const columns: Column<User>[] = [
        { header: 'ID', key: 'id' },
        { header: 'Full Name', key: 'name' },
        { header: 'Email Address', key: 'email' },
        { 
        header: 'Status', 
        key: 'status',
        render: (user) => (
            <span className={`badge ${user.status === 'Active' ? 'bg-success' : 'bg-danger'}`}>
            {user.status}
            </span>
        )
        },           
        {
        header: 'Actions',
        key: 'actions',
        render: (user) => (
            <button className="btn btn-sm btn-outline-primary" onClick={() => console.log(user.id)}>
            Edit
            </button>
        )
        }
    ];

    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 1;

    // Assume 'allUsers' is a large array of data
    const totalPages = Math.ceil(users.length / itemsPerPage);

    // Logic to slice the data for the current page
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentItems = users.slice(indexOfFirstItem, indexOfLastItem);

    return (  
        <>  
        <div className="d-flex justify-content-center align-items-center" style={{height: '100vh'}}>
            <div className="card" style={{width: "360px", padding: 20}}>
                <h1>My App</h1>
                <hr />
                <label>Username</label>
                <input type="text" className="form-control" placeholder="Enter Username" />
                <label>Password</label>
                <input type="password" className="form-control" placeholder="Enter Password" />
                <br />

                <div className="d-flex flex-row gap-2">
                    <button className="btn btn-success btn-md">
                        <i className="fa fa-sign-in"></i> Sign In
                    </button>    
                    <button className="btn btn-primary btn-md">
                        <i className="fa fa-plus-circle"></i> Sign Up
                    </button>
                </div>
            </div>
        </div>
        
        <DataTable columns={columns} data={users} hover bordered />

        <Pagination 
          currentPage={currentPage} 
          totalPages={totalPages} 
          onPageChange={(page) => setCurrentPage(page)} 
          alignment="end"
        />

        <button onClick={() => {
            setOpen(true);
        }}>Open</button>
        <Modal title="Login Form" isOpen={open} onClose={() => {
            console.log('close');
            setOpen(false);
        }} footer={<button className="btn btn-info btn-sm">save</button>}>
            <label>Product information</label>
            <input type="text" className="form-control"/>
        </Modal>

        <ProfilePage />
        </>
    )
}