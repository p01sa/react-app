import './App.css';
import React ,{ useState, useEffect } from 'react';
import Preview from './components/Preview';
import Message from './components/Message';
import NotesContainer from './components/Notes/NotesContainer';
import NotesList from './components/Notes/NotesList';
import Note from './components/Notes/Note';
import NoteForm from './components/Notes/NoteForm';
import Alert from './components/Alert';



function App() {
  const [notes, setNotes]= useState([]);
  const [content, setContent]= useState('');
  const [title, setTitle]= useState('');
  const [selectedNote, setSelectedNote]= useState(null);
  const [creating, setCreating]= useState(false);
  const [editing, setEditing]= useState(false);
  const [validationErrors, setvalidationErrors]= useState([]);

  useEffect(()=>{
    if(localStorage.getItem('notes')) {
      setNotes(JSON.parse(localStorage.getItem('notes')));
    }else {
      localStorage.setItem('notes', JSON.stringify([]));
    }
  }, []);

  useEffect(() =>{
    if (validationErrors.length !== 0){
      setTimeout(() => {
        setvalidationErrors([]);
      }, 3000);
    }
  }, [validationErrors])

  const saveLocalStorage = (key, value) => {
    localStorage.setItem(key, JSON.stringify(value));
  };

  const validate = () => {
    const validationErrors = [];
    let parsed = true;
    if (!title) {
      validationErrors.push('عنوان الملاحظة مطلوب');
      parsed = false;
    }
  

    if(!content) {
    validationErrors.push('محتوى الملاحظة مطلوب');
    parsed = false;
    }

  setvalidationErrors(validationErrors);
  return parsed;
}

  // تغير عنوان الملاحظة
  const changeTitleHandler = (event) => {
    setTitle(event.target.value);
  };
  //تغير نص الملاحظة
  const changeContentHandler = (event) => {
    setContent(event.target.value);
  }
  //حفظ ملاحظة
  const seveNoteHandler = () => {

    if (!validate()) return;
    const note = {
      id: new Date,
      title: title,
      content: content,
    }
    const updatedNotes = [...notes, note];

    saveLocalStorage('notes', updatedNotes);
    setNotes(updatedNotes);
    setCreating(false);
    setSelectedNote(note.id);
    setTitle('');
    setContent('');
  }
  //اختيار ملاحظة
  const SelectNoteHandler = noteid => {
    setSelectedNote(noteid);
    setCreating(false);
    setEditing(false);

  }
//تعديل ملاحظة
  const editNoteHandler = () => {
    const note = notes.find(note => note.id === selectedNote);
    setEditing(true);
    setTitle(note.title);
    setContent(note.content);
  }
  //تعديل الملاحظة
  const updatedNoteHandler = () => {
    if (!validate()) return;
    const updatedNotes = [...notes];
    const noteIndex = notes.findIndex(note => note.id === selectedNote);
    updatedNotes[noteIndex] = {
      id: selectedNote,
      title: title,
      content: content,
    };
    saveLocalStorage('notes', updatedNotes);
    setNotes(updatedNotes);
    setEditing(false);
    setTitle('');
    setContent('');
  }
  //حذف ملاحظة 
  const deleteNoteHandler = () => {
    const updatedNotes = [...notes];
    const noteIndex = updatedNotes.findIndex(note => note.id === selectedNote);
    notes.splice(noteIndex, 1);
    saveLocalStorage('notes', updatedNotes);
    setNotes(notes);
    setSelectedNote(null);
  };
  const addNoteHandler =()=>{
    setCreating(true);
    setEditing(false);
    setTitle('');
    setContent('');
  }
  

  const getAddNote = () => {
    return (
      <NoteForm
        formTitle='اضافة ملاحظة جديدة'
        title={title}
        content={content}
        titleChanged={changeTitleHandler}
        contentChanged={changeContentHandler}
        submitText='حفظ'
        submitClicked={seveNoteHandler}
      />    
    )
  };

  const getPreview = () => {
    if (notes.length === 0){
      return <Message title="لا توجد ملاحظات حاليا" />;
    }
    if (!selectedNote){
      return <Message title="الرجاء اختيار ملاحظة من القائمة" />;
    }
    const note = notes.find(note=>{
      return note.id === selectedNote;
    });
    
    let noteDisplay =(
      <div>
        <h2>{note.title}</h2>
        <p>{note.content}</p>
      </div>
    );
    if (editing) {
      noteDisplay = (
        <NoteForm
        formTitle='تعديل ملاحظة'
        title={title}
        content={content}
        titleChanged={changeTitleHandler}
        contentChanged={changeContentHandler}
        submitText='تعديل'
        submitClicked={updatedNoteHandler}
      />    
      ) 
    };
      
    return (
      <div>
        {!editing && 
         <div className="note-operations">
           <a href="#" onClick={editNoteHandler}>
             <i className="fa fa-pencil-alt" />
           </a>
           <a href="#" onClick={deleteNoteHandler}>
             <i className="fa fa-trash" />
           </a>
         </div>
        
        };
         {noteDisplay}
      </div>
    );
  };
  
  return (
    <div className="App">
      <NotesContainer>
        <NotesList>
          {notes.map(note=><Note key={note.id} 
          title={note.title} 
          noteClicked={()=>SelectNoteHandler(note.id)}
          active={selectedNote === note.id}/>)}
        </NotesList>
        <button className="add-btn" onClick={addNoteHandler}>+</button>
      </NotesContainer>
      <Preview>
        {creating ? getAddNote(): getPreview()}
      </Preview>
      {validationErrors.length !== 0 && <Alert validationMessages={validationErrors}/>}
    </div>
  );
}

export default App;
