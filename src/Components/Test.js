import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Col, Container, Row , Button , Card } from 'react-bootstrap'

const Test = () => {
  const [products, setProducts] = useState([])
  useEffect(() => {
    axios.get("https://fakestoreapi.com/products").then((res) => {
      console.log(res.data);
      setProducts(res.data);
    })
  }, [])
  return (
    <div>
      <Container>
        <Row>
          {
            products.map((product, index) => {
              return (
                <Col key={index}>
                  <Card style={{ width: '18rem' }}>
                    <Card.Img variant="top" src={product.image} />
                    <Card.Body>
                      <Card.Title>
                        {product.category}
                      </Card.Title>
                      <Card.Text>
                        {product.title}
                      </Card.Text>
                      <Button variant="primary">views</Button>
                    </Card.Body>
                  </Card>
                </Col>
              )
            })
          }
        </Row>
      </Container>
    </div>
  )
}

export default Test