import { Box, Typography } from '@mui/material';
import { makeStyles } from '@mui/styles';
import Typewriter from 'typewriter-effect';
import React from 'react';
import SocialStack from './SocialStack';

const useStyles = makeStyles((theme) => {
    return {
        bannerSection: {
            position: 'relative',
            width: '100%',
            minHeight: '300px',
            display: 'flex',
            flexDirection: 'column',
            [theme.breakpoints.down('sm')]: {
                minHeight: '380px',
            },
        },
        banner: {
            position: 'absolute',
            backgroundImage: 'url(bg.jpg)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            width: '100%',
            height: '100%',
        },
        bannerFade: {
            background: 'linear-gradient(90deg, rgba(36, 36, 46, 0.8) 15%, rgba(36, 36, 46, 0.7) 50%, rgba(36, 39, 41, 0.7) 100%)',
            width: '100%',
            height: '100%',
        },
        bannerContent: {
            position: 'relative',
            display: 'flex',
            flexDirection: 'column',
        },
        bannerContentTitleTxt: {
            fontSize: '36px',
            fontWeight: 800,
        },
        bannerContentDetailTxt: {
            fontSize: 'min(16px, 5vw)',
            whiteSpace: 'nowrap',
        }
    }
})

const typeWriter = (writer) => {
    const roles = ['Software Engineer.', 'AI Engineer.', 'Data Engineer.'];

    writer.typeString('Hello World.')
        .pauseFor(2500)
        .deleteAll()
        .pauseFor(500)
        .typeString('I am ');

    roles.forEach((role, index) => {
        writer.typeString(role).pauseFor(2500);
        if (index < roles.length - 1) {
            writer.deleteChars(role.length).pauseFor(500);
        }
    });

    writer.deleteAll().pauseFor(500).start();
}

const BannerSection = () => {
    const classes = useStyles();

    return (
        <Box className={classes.bannerSection} mt={8}>
            <Box className={classes.banner}>
                <Box className={classes.bannerFade} />
            </Box>
            <Box className={classes.bannerContent} p={8} px={{ xs: 3, sm: 8 }} pb={2}>
                <Typography className={classes.bannerContentTitleTxt} color='text.primary' mb={2}>
                    Welcome to my Portfolio!
                </Typography>
                <Typography className={classes.bannerContentDetailTxt} component='div' color='text.secondary'>
                    <Typewriter
                        onInit={typeWriter}
                        options={{
                            deleteSpeed: 10,
                            loop: true,
                        }}
                    />
                </Typography>
            </Box>
            <SocialStack />
        </Box>
    )
}

export default BannerSection
