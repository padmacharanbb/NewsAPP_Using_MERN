import React from 'react'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import cardimage from '../images/banner.png';

const NewsList = ( {title,description,url,src}) => {
return (

<Card className='mb-3 d-inline-block mx-3 my-3 px-3 py-3' style={{ maxWidth:'345px' }}>
  <Card.Img style={{height:'200px' ,width:'300px'}} variant="top" src={src? src:cardimage} />
  <Card.Body>
    <Card.Title>{title.slice(0,50)}</Card.Title>
    <Card.Text>
      {description? description.slice(0,100) : " dummpy description "}
    </Card.Text>
    <Button variant="primary" href={url}>Read More</Button>
  </Card.Body>
</Card>
)
}

export default NewsList