// envelope 1
$(document).ready(function () {
  var envelope = $('#envelope')
  var btn_open = $('#open')
  var btn_reset = $('#reset')

  envelope.click(function () {
    open()
  })
  btn_open.click(function () {
    open()
  })
  btn_reset.click(function () {
    close()
  })

  function open() {
    envelope.addClass('open').removeClass('close')
  }
  function close() {
    envelope.addClass('close').removeClass('open')
  }
})

// envelope 2
$(document).ready(function () {
  var envelope2 = $('#envelope2')
  var btn_open2 = $('#open2')
  var btn_reset2 = $('#reset2')

  envelope2.click(function () {
    open()
  })
  btn_open2.click(function () {
    open()
  })
  btn_reset2.click(function () {
    close()
  })

  function open() {
    envelope2.addClass('open').removeClass('close')
    document.getElementById('clickSound').play()
  }
  function close() {
    envelope2.addClass('close').removeClass('open')
  }
})

// envelope 3
$(document).ready(function () {
  var envelope3 = $('#envelope3')
  var btn_open3 = $('#open3')
  var btn_reset3 = $('#reset3')

  envelope3.click(function () {
    open()
  })
  btn_open3.click(function () {
    open()
  })
  btn_reset3.click(function () {
    close()
  })

  function open() {
    envelope3.addClass('open').removeClass('close')
  }
  function close() {
    envelope3.addClass('close').removeClass('open')
  }
})
