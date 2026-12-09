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
                <Col>
                  <Card style={{ width: '18rem' }}>
                    <Card.Img variant="top" src={product.image} />
                    <Card.Body>
                      <Card.Title>Card Title</Card.Title>
                      <Card.Text>
                        
                      </Card.Text>
                      <Button variant="primary"></Button>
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

export default Testk