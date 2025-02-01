import "../components/styles.css";
import React, { useState } from "react";
import useCommentTree from "../hooks/use-comment-tree";
import Comment from "./Comment";
import { NestedCommentProps } from "./types";

const NestedCommnets: React.FC<NestedCommentProps> = ({
  comments,
  onSubmit = () => {},
  onEdit = () => {},
  onDelete = () => {},
  onUpvote = () => {},
  onDownvote = () => {},
}) => {
  const [comment, setcomment] = useState<string>("");
  const [sortOrder, setSortOrder] = useState<string>("newest");

  const {
    comments: commentsData,
    insertComment,
    editComment,
    deleteComment,
    upDownVoteComment,
    sortComments,
  } = useCommentTree(comments);

  function handleChange(e: React.ChangeEvent<HTMLTextAreaElement>) {
    setcomment(e.target.value);
  }

  const handleUpvote = (commentId: number) => {
    upDownVoteComment(true, commentId);
    onUpvote(commentId);
    if (sortOrder === "most-voted") sortComments(sortOrder);
  };

  const handleDownvote = (commentId: number) => {
    upDownVoteComment(false, commentId);
    onDownvote(commentId);
    if (sortOrder === "most-voted") sortComments(sortOrder);
  };

  function handleReply(commentId: number | undefined, content: string) {
    insertComment(commentId, content);
    onSubmit(content);
  }

  function handleEdit(commentId: number | undefined, content: string) {
    editComment(commentId, content);
    onEdit(content);
  }

  function handleDelete(commentId: number) {
    deleteComment(commentId);
    onDelete(commentId);
  }

  function handleSubmit() {
    if (comment) {
      handleReply(undefined, comment);
      setcomment("");
    }
  }

  function handleSortOrder(e: React.ChangeEvent<HTMLSelectElement>) {
    setSortOrder(e.target.value);
    sortComments(e.target.value);
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
      handleSubmit();
    }
  }

  return (
    <>
      <div className="add-comment">
        <textarea
          value={comment}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          rows={3}
          color={"50"}
          className="comment-textarea"
          placeholder="Add new comment"
          aria-label="Add a new comment"
        />
        <button className="comment-button" onClick={handleSubmit}>
          Add Comment
        </button>
      </div>

      <div
        className=""
        style={{
          marginTop: "5px",
          marginBottom: "5px",
        }}
      >
        <label htmlFor="sortOrder">SortBy:</label>
        <select value={sortOrder} id="sortOrder" onChange={handleSortOrder}>
          <option value="newest">Newest</option>
          <option value="oldest">Oldest</option>
          <option value="most-voted">Most Voted</option>
        </select>
      </div>

      {commentsData.map((comment) => {
        return (
          <Comment
            key={comment.id}
            comment={comment}
            onSubmitComment={handleReply}
            onEditComment={handleEdit}
            onDeleteComment={handleDelete}
            onUpvoteComment={handleUpvote}
            onDownvoteComment={handleDownvote}
          />
        );
      })}
    </>
  );
};

export default NestedCommnets;
