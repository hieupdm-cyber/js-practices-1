const onLoad = addEventListener('load', function(e) {
        const playerName = this.prompt("Enter your Name")
        const welcomeText = `Welcome ${playerName}. Enjoy the Games!`
        const notWelcomeText = `You are not old enough!`

        if (!playerName || !playerName.trim) {
            this.alert("Thank you for being here. It is sad to say Goodbye!")
        } else {
            confirmation()
        }

    function confirmation() {
        let isConfirmed = confirm("Are you 18 or older?")
        if (isConfirmed === true) {
            this.alert(welcomeText)
        } else {
            this.alert(notWelcomeText)
        }
    }
})
