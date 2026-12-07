import { REVISION } from 'three/webgpu';

const STORAGE_KEY = 'threejs-inspector';

function _parseStorage() {

	try {

		const data = JSON.parse( localStorage.getItem( STORAGE_KEY ) || '{}' );
		return data && typeof data === 'object' ? data : {};

	} catch {

		// 数据损坏时按空状态处理，避免 import 阶段直接抛错
		return {};

	}

}

function getItem( id ) {

	if ( typeof localStorage === 'undefined' ) return {};

	const data = _parseStorage();

	if ( data.version !== REVISION ||
		 data.settings && ( data.settings.storage === 'url' && data.settings.url !== location.href ) ) {

		localStorage.removeItem( STORAGE_KEY );

		return {};

	}

	return data[ id ] || {};

}

function setItem( id, state ) {

	if ( typeof localStorage === 'undefined' ) return;

	const data = _parseStorage();

	if ( state === null ) {

		delete data[ id ];

	} else {

		data[ id ] = state;

	}

	data.settings = data.settings || {};
	data.settings.url = data.settings.url || location.href;
	data.settings.storage = data.settings.storage || 'url';
	data.version = REVISION;

	localStorage.setItem( STORAGE_KEY, JSON.stringify( data ) );

}

export { getItem, setItem };
