import React from 'react'

const Header = ({ theme, setTheme }) => {

  return (
    <div className='navbar'>

      <div className="logo">

        <img
          src='https://play-lh.googleusercontent.com/xgn9DZAlX593plws7XSX7YlskkXtxZywVDzJW_OP7BHf7ebTCNpTzwCZvUfGZeKX1Ns8'
          alt=""
        />

        <h2 className='Appname'>
          Taskmate
        </h2>

      </div>

      <div className="themebox">

        <div className="theme-box">

          <div
            className={`theme ${theme === "theme1" ? "active" : ""}`}
            onClick={() => setTheme("theme1")}
          ></div>

          <div
            className={`theme ${theme === "theme2" ? "active" : ""}`}
            onClick={() => setTheme("theme2")}
          ></div>

          <div
            className={`theme ${theme === "theme3" ? "active" : ""}`}
            onClick={() => setTheme("theme3")}
          ></div>

          <div
            className={`theme ${theme === "theme4" ? "active" : ""}`}
            onClick={() => setTheme("theme4")}
          ></div>

        </div>

      </div>

    </div>
  )
}

export default Header