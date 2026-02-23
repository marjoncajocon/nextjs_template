'use client'

export default function Login() {
   

    const handleSubmit = (data: FormData) => {
      alert(data.get('username'));
      alert(data.get('password'));
    }    


    return (  
        <>  
        <form action={handleSubmit}>
          <div className="d-flex justify-content-center align-items-center" style={{height: '100vh'}}>
              <div className="card" style={{width: "360px", padding: 20}}>
                  <h1>My App</h1>
                  <hr />
                  <label>Username</label>
                  <input name="username" type="text" className="form-control" placeholder="Enter Username" />
                  <label>Password</label>
                  <input name="password" type="password" className="form-control" placeholder="Enter Password" />
                  <br />

                  <div className="d-flex flex-row gap-2">
                      <button className="btn btn-success btn-md" type="submit">
                          <i className="fa fa-sign-in"></i> Sign In
                      </button>    
                      <button className="btn btn-primary btn-md">
                          <i className="fa fa-plus-circle"></i> Sign Up
                      </button>
                  </div>
              </div>
          </div>
        </form>
      
        </>
    )
}
