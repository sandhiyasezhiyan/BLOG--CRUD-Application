import React ,{useEffect,useState }from 'react'
import axios from 'axios'

function Home(){
    const[data,setData] = useState([])
    const [title,setTitle]=useState('')
    const [content,setContent]=useState('')
    const [editId, setEditId] = useState(null)
    const [img, setImg] = useState(null);
    const [selectedPost, setSelectedPost] = useState(null);

    const handleInsert = (e) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) {
    alert("Please fill all fields");
    return;
}

    if (editId !== null) {
     const formData = new FormData();

formData.append('title', title);
formData.append('content', content);

if (img) {
    formData.append('img', img);
}

axios.put(`http://localhost:8081/update/${editId}`, formData)
        .then(res => {
            console.log(res.data);
            window.location.reload();
        })
        .catch(err => console.log(err));

    } else {
    const formData = new FormData();

    formData.append('title', title);
    formData.append('content', content);
    formData.append('img', img);

    axios.post('http://localhost:8081/create', formData)
    .then(res => {
        console.log(res.data);
        window.location.reload();
    })
    .catch(err => console.log(err));
}
};

const handleDelete = (id) => {
    axios.delete(`http://localhost:8081/delete/${id}`)
    .then(res => {
        console.log(res.data);
        window.location.reload();
    })
    .catch(err => console.log(err));
};

const handleEdit = (posts) => {
    setEditId(posts.id);
    setTitle(posts.title);
    setContent(posts.content);
    setImg(null);
};

const handleView = (posts) => {
    setSelectedPost(posts);
};

    

    
        useEffect(()=>{
            axios.get('http://localhost:8081/')
            .then(res => setData(res.data))
            .catch(err=> console.log(err));

        }, [])

        return (
            <div className="container mt-5">
                {selectedPost && (
    <div className="card shadow p-4 mb-4">
        <h3>Blog Details</h3>

        <h5>{selectedPost.title}</h5>

        <p>{selectedPost.content}</p>

        {selectedPost.img && (
            <img
                src={`http://localhost:8081/uploads/${selectedPost.img}`}
                width="200"
                alt="Blog"
                className="mb-3"
            />
        )}

        <button
            className="btn btn-secondary"
            onClick={() => setSelectedPost(null)}
        >
            Close
        </button>
    </div>
)}
                <div className="card shadow p-4 mb-4">
                    <h3 className="text-center mb-3">Create New Blog</h3>
                <form onSubmit={handleInsert}>
                    <label>Title:</label><br></br>
                    <input name="title" className="form-control mb-3" value={title} 
                    onChange={(e)=> setTitle(e.target.value)} 
                    placeholder="enter the title"></input><br></br>
                    <label>Content</label><br></br>
                    <textarea name="content" className="form-control mb-3" value={content}
                    onChange={(e)=> setContent(e.target.value)}
                    placeholder="enter the content"></textarea><br></br>
                    <label>Image:</label><br />
                    <input type="file" name="img"  className="form-control mb-3" accept="image/*"
                    onChange={(e) => setImg(e.target.files[0])}/><br />
                    < button type="submit" className="btn btn-success" >Insert</button>
                </form>
                </div>
                <div className="table-responsive">
                    <h3 className="text-center mt-5 mb-3">Blog Posts</h3>
                    <table className="table table-bordered 
                    table-striped table-hover text-center 
                    align-middle shadow">
                        <thead className="table-dark">
                        
                            <tr>
                                <th>Title</th>
                                <th>Content</th>
                                <th>Img</th>
                                <th>Publish Date</th>
                                <th>Action</th>
                                
                            </tr>
                        
                        
                        </thead>
                        <tbody>
    {data.map((posts) => (
        <tr key={posts.id}>
            <td>{posts.title}</td>
            <td>{posts.content}</td>
            

            <td>
                {posts.img && (
                    <img
                        src={`http://localhost:8081/uploads/${posts.img}`}
                        width="100"
                        height="80"
                        alt="Blog"
                    />
                    
                )}
            </td>
            <td>{new Date(posts.created_at).toLocaleDateString('en-IN')}</td>

            <td>
                <button className="btn btn-warning btn-sm me-2" onClick={() => handleEdit(posts)}>Update</button>
                <button className="btn btn-danger btn-sm me-2"  onClick={() => handleDelete(posts.id)}>Delete</button>
                <button className="btn btn-info btn-sm me-2"
 onClick={() => handleView(posts)}>View</button>
            </td>
        </tr>
    ))}
</tbody>
                        
                    </table>
                </div>
            </div>
        )
}
export default Home