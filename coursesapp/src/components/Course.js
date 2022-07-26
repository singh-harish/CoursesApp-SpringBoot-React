import React from "react";
import { Button, Card, CardBody, CardTitle, CardSubtitle, Container} from "reactstrap";

function Course({ course }) {
    return (
        <Card className="text-center" >
            {/* <img alt="fetching" src="https://picsum.photos/300/200"/> */}
            <CardBody>
                <CardTitle className="font-weight-bold" tag="h5">
                    { course.title }
                </CardTitle>
                <CardSubtitle className="mb-2 text-muted" tag="h6">
                    { course.desc }
                </CardSubtitle>
                <Container className="text-center">
                    <Button color="warning">Update</Button>
                    <Button color="danger">Delete</Button>
                </Container>
            </CardBody>
        </Card>
    )
}

export default Course;