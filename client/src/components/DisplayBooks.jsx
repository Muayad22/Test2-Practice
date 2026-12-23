import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Alert, Col, Container, DropdownItem, DropdownMenu, DropdownToggle, Row, Spinner, Table, UncontrolledDropdown } from "reactstrap";
import { delBook, getBooks, updateBook } from "../features/BookSlice";
import moment from 'moment';
import { FaPen, FaTrashAlt, FaEllipsisH } from "react-icons/fa";
import {Button,Modal,ModalHeader,ModalBody,ModalFooter,Input,Label,Form,FormGroup,} from 'reactstrap';

const DisplayBooks=()=>{
    const [modal, setModal] = useState(false);
    const [unmountOnClose, setUnmountOnClose] = useState(true);
    let [bookId, setBookId]= useState("")
    let [bname,setBname]= useState("")
    let [bauthor,setBauthor]= useState("")
    let [pubdate,setPubdate]= useState("")

    const {books}= useSelector((state)=>state.book)
    const dispatch = useDispatch()

    const toggle = (name,author,pubdate, id) => {
        setBookId(id);
        setBname(name);
        setBauthor(author);
        setPubdate(pubdate);
        setModal(!modal)
    };

    const handleUpdate=()=>{
        const bdata = {name:bname,author:bauthor,pubdate:pubdate,_id:bookId}
        dispatch(updateBook(bdata))
    }

    const handleDelete=(bid)=>{
        if(window.confirm("Are you sure you want to delete this book?")==true)
            dispatch(delBook(bid))
    }

    useEffect(()=>{
        dispatch(getBooks())
    }, [dispatch]);
    
    return (
        <>
            <div className="container-center">
                    
                        {
                            books.map((book) => {
                                return (
                                    <article className="post-card">
                                        <div className="post-head">
                                            <div>
                                                <div className="post-author">
                                                    {book.author}
                                                </div>
                                                <div className="post-meta">
                                                    <span title={new Date(book.createdAt).toLocaleString()}>
                                                        {moment(book.createdAt).fromNow()}
                                                    </span>
                                                </div>
                                            </div>
                                            <UncontrolledDropdown className="ms-auto">
                                                <DropdownToggle className="post-menu-btn" title="Post Options">
                                                    <FaEllipsisH />
                                                </DropdownToggle>
                                                <DropdownMenu end className="post-menu">
                                                    <DropdownItem onClick={() => toggle(book.name,book.author,book.pubdate, book._id)}>
                                                        <FaPen /> Edit Post
                                                    </DropdownItem>
                                                    <DropdownItem className="text-danger" onClick={()=> handleDelete(book._id)}>
                                                        <FaTrashAlt /> Delete Post
                                                    </DropdownItem>
                                                </DropdownMenu>
                                            </UncontrolledDropdown>
                                        </div>
                                        <p className="post-msg mb-0">{book.name}</p>
                                        <p className="post-msg mb-0">{book.pubdate}</p>
                                        {
                                            book.lat && book.lng ? (
                                                <iframe src={`https://maps.google.com/maps?q=${book.lat},${book.lng}&h1=es;&output=embed`} width="auto" height="auto" />
                                            ) : null
                                        }

                                    </article>
                                )
                            })
                        }

                
            </div>
            <Modal isOpen={modal} toggle={toggle} unmountOnClose={unmountOnClose}>
                    <ModalHeader toggle={toggle}>Update Message</ModalHeader>
                    <ModalBody>
                        <Input type="text" value={bname} onChange={(e) => setBname(e.target.value)}/><br/>
                        <Input type="text" value={bauthor} onChange={(e) => setBauthor(e.target.value)}/><br/>
                        <Input type="text" value={pubdate} onChange={(e) => setPubdate(e.target.value)}/>
                    </ModalBody>
                    <ModalFooter>
                        <Button color="primary" onClick={() => {
                            bname && bauthor && pubdate ?  (toggle(), handleUpdate()) : alert("Enter Message..")
                        }}>
                            UPDATE
                        </Button>{' '}
                        <Button color="secondary" onClick={toggle}>
                            Cancel
                        </Button>
                    </ModalFooter>
                </Modal>
        </>
    )
}

export default DisplayBooks;


const handleUpdate1=()=>{
    const bdata={name:bname,author:bauthor,pubdate:pubdate,_id:bookId}
        dispatch(updateBook(bdata))
}

const handleDelete=(bid)=>{
    if(window.confirm("are you sure you want to delete?")==true){
        dispatch(delBook(bid))
    }
}

useEffect(()=>{
    dispatch(getBooks())
},[dispatch()]
)
