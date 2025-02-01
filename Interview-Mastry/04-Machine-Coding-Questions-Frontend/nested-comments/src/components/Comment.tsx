import "./styles.css";
import React, { useState, useRef, useEffect } from "react";
import { CommentProps, NestedCommentProps } from "./types";

const Comment: React.FC<CommentProps> = ({
  comment,
  onSubmitComment = () => {},
  onEditComment = () => {},
  onDeleteComment = () => {},
  onUpvoteComment = () => {},
  onDownvoteComment = () => {},
}) => {
  const [expand, setExpand] = useState<boolean>(false);
  const [replyContent, setReplyContent] = useState<string>("");

  const [editMode, seteditMode] = useState<boolean>(false);

  const [editedContent, seteditedContent] = useState<string>(comment.content);

  const replyTextAreaRef = useRef<HTMLTextAreaElement>(null);

  const editTextareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (editMode && editTextareaRef.current) editTextareaRef.current.focus();
    if (expand && replyTextAreaRef.current) replyTextAreaRef.current.focus();
  }, [editMode, expand]);

  function toggleEditMode() {
    seteditMode(!editMode);
    seteditedContent(comment.content);
  }

  function handleChange(e: React.ChangeEvent<HTMLTextAreaElement>) {
    if (editMode) {
      seteditedContent(e.target.value);
    } else setReplyContent(e.target.value);
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
      if (editMode) {
        handleEditSubmit();
      } else handleReplySubmit();
    }
  }

  function toggleExpand() {
    setExpand(!expand);
  }

  function handleReplySubmit() {
    if (replyContent) {
      onSubmitComment(comment.id, replyContent);
      setReplyContent("");
    }
  }

  function handleEditSubmit() {
    onEditComment(comment.id, editedContent);
    seteditMode(false);
  }

  return (
    <div className="comment">
      {!editMode ? (
        <>
          <p className="comment-content">{comment.content}</p>
          <p className="comment-info">Votes: {comment.votes}</p>
          <p className="comment-info">
            {new Date(comment.timestamp).toLocaleDateString()}
          </p>
        </>
      ) : (
        <div className="add-comment">
          <textarea
            value={editedContent}
            ref={editTextareaRef}
            onChange={handleChange}
            onKeyDown={handleKeyDown}
            rows={3}
            color={"50"}
            className="comment-textarea"
            placeholder="Add new comment"
            aria-label="Edit comment"
          />
          <button className="comment-button" onClick={handleEditSubmit}>
            Edit Comment
          </button>
          <button className="comment-button" onClick={toggleEditMode}>
            Cancel Edit
          </button>
        </div>
      )}
      <div className="comment-actions">
        <button
          onClick={() => onUpvoteComment(comment.id)}
          className="comment-button"
        >
          👍
        </button>
        <button
          onClick={() => onDownvoteComment(comment.id)}
          className="comment-button"
        >
          👎
        </button>

        <button className="comment-button" onClick={toggleExpand}>
          {expand ? "Hide Reply" : "Reply"}
        </button>
        <button className="comment-button" onClick={toggleEditMode}>
          Edit
        </button>
        <button
          className="comment-button"
          onClick={() => onDeleteComment(comment.id)}
          aria-label="Delete comment"
        >
          Delete
        </button>
      </div>

      {expand && (
        <div className="comment-reply">
          <div className="add-comment">
            <textarea
              value={replyContent}
              ref={replyTextAreaRef}
              onChange={handleChange}
              onKeyDown={handleKeyDown}
              rows={3}
              color={"50"}
              className="comment-textarea"
              placeholder="Add new comment"
            />
            <button className="comment-button" onClick={handleReplySubmit}>
              Add Comment
            </button>
          </div>
          {comment?.replies?.map((reply) => {
            return (
              <Comment
                key={reply.id}
                comment={reply}
                onSubmitComment={onSubmitComment}
                onEditComment={onEditComment}
                onDeleteComment={onDeleteComment}
                onUpvoteComment={onUpvoteComment}
                onDownvoteComment={onDownvoteComment}
              />
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Comment;
