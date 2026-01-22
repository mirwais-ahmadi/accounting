import { Triangle } from 'react-loader-spinner'

export default function MyComponent() {
  return (
  <div className='h-full w-full flex justify-center items-center'>


<Triangle
visible={true}
height="180"
width="80"
color="#224e6d"
ariaLabel="triangle-loading"
wrapperStyle={{}}
wrapperClass="d"
/>
</div>
  )
}