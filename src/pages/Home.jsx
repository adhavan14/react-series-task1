import { useState } from "react";
import ReviewModel from "../component/ReviewModel";
import { Button, Card, CardActions, CardContent, Typography } from "@mui/material";

const Home = () => {

    const reviews = [
        { title: "Madharasi", description: "good movie!", rating: 5 },
        { title: "Coolie", description: "Could be better.", rating: 3 },
        { title: "Retro", description: "master piece", rating: 6 }
    ];

    const handleSaveReview = (review) => {
        console.log("Review saved:", review);
        setReviewList([...reviewList, review])
        setIsOpen(false);
    }

    const [isOpen, setIsOpen] = useState(false);
    
    const [reviewList, setReviewList] = useState(reviews);

    const handleAddReview = () => {
        setIsOpen(true);
    }

    const handleClose = () => {
        setIsOpen(false);
    }

    const handleDeleteReview = (index) => {
        const newList = reviewList.filter((_, i) => i !== index);
        setReviewList(newList);
    }

    const [reviewDetails, setReviewDetails] = useState({
        title: "",
        description: "",
        rating: 0  
    })

    const handleChange = (e) => {
        setReviewDetails({
            ...reviewDetails,
            [e.target.name] : e.target.value
        })
    }

    const handleSave = (e) => {
        e.preventDefault();
        handleSaveReview(reviewDetails);
    }

    const handleEditReview = (index) => {
        const review = reviewList[index];
        setReviewDetails(review);
        setIsOpen(true);
    }

    return (
        <div>
            <button onClick={handleAddReview}>+ Add Review</button>
            <ReviewModel isOpen={isOpen} handleClose={handleClose} handleChange={handleChange} reviewDetails={reviewDetails} handleSave={handleSave} />
            <div>
                {reviewList.map((review, index) => (
                    <Card key={index} sx={{width:300, marginBottom:2}}>
                        <CardContent>
                            <h3>
                                {review.title}
                            </h3>
                            <Typography>
                                {review.description}
                            </Typography>
                            <Typography>
                                Rating: {review.rating}
                            </Typography>
                        </CardContent>
                        <CardActions>
                            <Button  variant="contained" onClick={() => handleEditReview(index)}>Edit</Button>
                            <Button sx={{color:"red"}} onClick={() => handleDeleteReview(index)} variant="outlined">Delete</Button>
                        </CardActions>
                    </Card>
                ))}
            </div>
        </div>
    )
}

export default Home;