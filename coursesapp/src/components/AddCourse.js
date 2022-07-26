import React, { Fragment, useEffect } from "react";
import { Button, Container, Form, FormGroup, Input} from "reactstrap";

function AddCourse() {

    useEffect(() => {
        document.title= "Add Course || Capla Softwasa";
    }, []);

    return (
        <Fragment>
            <h1 className="text-center my-3">Fill Course Details</h1>
            <Form>
                <FormGroup>
                    <label for="userId">Course ID </label>
                    <Input id="userId" name="userId" placeholder="Enter ID" type="text"/>
                </FormGroup>
                <FormGroup>
                    <label for="title">Title </label>
                    <Input id="title" name="title" placeholder="Enter Title" type="text"/>
                </FormGroup>
                <FormGroup>
                    <label for="desc">Description </label>
                    <Input id="desc" name="desc" placeholder="Enter Description" type="textarea" style={{height: 150}}/>
                </FormGroup>
                <Container className="text-center">
                    <Button color="success">Add</Button>
                    <Button color="warning ml-3">Clear</Button>
                </Container>
            </Form>
        </Fragment>
    )
}

export default AddCourse;