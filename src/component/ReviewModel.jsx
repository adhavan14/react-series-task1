import { Box, Modal } from "@mui/material"
import { useState } from "react"

const ReviewModel = ({isOpen, handleClose, handleChange, reviewDetails, handleSave}) => {


    

    return (
        <Modal open={isOpen} onClose={handleClose}>
            <Box sx={{ p: 3, bgcolor: 'background.paper', borderRadius: 2, maxWidth: 400, mx: 'auto', mt: 8 }}>
                <h2>Add a Review</h2>
                <form onSubmit={handleSave}>
                    <input
                        type="text"
                        name="title"
                        placeholder="Title"
                        value={reviewDetails.title}
                        onChange={handleChange}
                        style={{ display: 'block', marginBottom: 12, width: '100%' }}
                    />
                    <textarea
                        name="description"
                        placeholder="Description"
                        value={reviewDetails.description}
                        onChange={handleChange}
                        style={{ display: 'block', marginBottom: 12, width: '100%' }}
                    />
                    <select
                        type="number"
                        name="rating"
                        placeholder="Rating"
                        value={reviewDetails.rating}
                        onChange={handleChange}
                        style={{ display: 'block', marginBottom: 12, width: '100%' }}
                    >
                        <option value="1">1</option>
                        <option value="2">2</option>
                        <option value="3">3</option>
                        <option value="4">4</option>
                        <option value="5">5</option>
                    </select>
                    <button type="submit">Save</button>
                    <button onClick={handleClose}>Cancel</button>
                </form>
            </Box>
        </Modal>
    );
}

export default ReviewModel