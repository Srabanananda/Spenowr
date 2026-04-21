import React, { useState, useCallback } from 'react';
import { View, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome5';
import {
    Menu,
    MenuOptions,
    MenuOption,
    MenuTrigger,
} from 'react-native-popup-menu';
import ReportPost from './ReportPost';

const MoreOptions = React.memo(({ reportParams, VoteforPost, isVoted, postType }) => {
    const [show, setShow] = useState(false);
    const menuOptionsCustomStyles = { optionsContainer: styles.optionsContainer };
    const menuOptionCustomStyles = {
        optionWrapper: styles.optionContainer,
        optionText: styles.optionText,
    };

    // Define options based on conditions
    const options = useCallback(() => {
        return (isVoted === '0' && (postType === 'gallery' || postType === 'Quote'))
            ? [{ name: 'Report' }, { name: 'Vote For the Post' }]
            : [{ name: 'Report' }];
    }, [isVoted, postType]);

    // Handle menu option selection
    const checkSelected = useCallback((selected) => {
        switch (selected) {
            case 0:
                setShow(true);
                break;
            case 1:
                VoteforPost();
                break;
            default:
                break;
        }
    }, [VoteforPost]);

    return (
        <View>
            <Menu onSelect={checkSelected}>
                <MenuTrigger>
                    <Icon name={'ellipsis-v'} size={20} />
                </MenuTrigger>
                <MenuOptions customStyles={menuOptionsCustomStyles}>
                    {options().map(({ name }, index) => (
                        <MenuOption key={index} text={name} value={index} customStyles={menuOptionCustomStyles} />
                    ))}
                </MenuOptions>
            </Menu>
            <ReportPost reportParams={reportParams} setShow={setShow} show={show} />
        </View>
    );
});

const styles = StyleSheet.create({
    optionsContainer: {
        minWidth: 180,
        borderRadius: 8,
        paddingVertical: 6,
    },
    optionContainer: {
        height: 40,
        justifyContent: 'center',
        paddingHorizontal: 14,
    },
    optionText: {
        color: '#222',
        fontSize: 14,
    },
});

export default MoreOptions;
